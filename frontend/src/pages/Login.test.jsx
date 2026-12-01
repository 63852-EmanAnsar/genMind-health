
import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Routes, Route } from "react-router-dom";

import Login from "./Login";
import { loginUser } from "../services/api";

// Mock the login API
vi.mock("../services/api", () => ({
  loginUser: vi.fn(),
}));

// Helper function to render Login with routing
const renderLogin = () => {
  return render(
    <MemoryRouter initialEntries={["/login"]}>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/dashboard"
          element={<h1>Dashboard Page</h1>}
        />
        <Route
          path="/register"
          element={<h1>Register Page</h1>}
        />
      </Routes>
    </MemoryRouter>
  );
};

describe("Login Component Tests", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  // TC-01: Login page rendering
  it("should render the login page correctly", () => {
    renderLogin();

    expect(
      screen.getByRole("heading", { name: "Welcome Back" })
    ).toBeInTheDocument();

    expect(
      screen.getByPlaceholderText("Enter your email")
    ).toBeInTheDocument();

    expect(
      screen.getByPlaceholderText("Enter your password")
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: "Login" })
    ).toBeInTheDocument();
  });

  // TC-02: Empty email validation
  it("should require an email address", () => {
    renderLogin();

    const email = screen.getByPlaceholderText("Enter your email");

    expect(email).toBeRequired();
    expect(email.checkValidity()).toBe(false);
  });

  // TC-03: Empty password validation
  it("should require a password", () => {
    renderLogin();

    const password = screen.getByPlaceholderText("Enter your password");

    expect(password).toBeRequired();
    expect(password.checkValidity()).toBe(false);
  });

  // TC-04: Invalid email validation
  it("should reject an invalid email address", async () => {
    const user = userEvent.setup();

    renderLogin();

    const email = screen.getByPlaceholderText("Enter your email");

    await user.type(email, "invalid-email");

    expect(email.checkValidity()).toBe(false);
    expect(loginUser).not.toHaveBeenCalled();
  });

  // TC-05: Successful login
  it("should save token and user and navigate to dashboard", async () => {
    const user = userEvent.setup();

    loginUser.mockResolvedValue({
      token: "test-jwt-token",
      user: {
        id: 1,
        name: "Test User",
        email: "test@example.com",
      },
    });

    renderLogin();

    await user.type(
      screen.getByPlaceholderText("Enter your email"),
      "test@example.com"
    );

    await user.type(
      screen.getByPlaceholderText("Enter your password"),
      "password123"
    );

    await user.click(screen.getByRole("button", { name: "Login" }));

    expect(await screen.findByText("Dashboard Page")).toBeInTheDocument();

    expect(localStorage.getItem("token")).toBe("test-jwt-token");

    expect(JSON.parse(localStorage.getItem("user"))).toEqual({
      id: 1,
      name: "Test User",
      email: "test@example.com",
    });

    expect(loginUser).toHaveBeenCalledWith({
      email: "test@example.com",
      password: "password123",
    });
  });

  // TC-06: Backend message error
  it("should display the backend error message", async () => {
    const user = userEvent.setup();

    loginUser.mockRejectedValue({
      response: {
        data: {
          message: "Invalid credentials",
        },
      },
    });

    renderLogin();

    await user.type(
      screen.getByPlaceholderText("Enter your email"),
      "wrong@example.com"
    );

    await user.type(
      screen.getByPlaceholderText("Enter your password"),
      "wrongpassword"
    );

    await user.click(screen.getByRole("button", { name: "Login" }));

    expect(
      await screen.findByText("Invalid credentials")
    ).toBeInTheDocument();
  });

  // TC-07: Backend error field
  it("should display the backend error field if message is unavailable", async () => {
    const user = userEvent.setup();

    loginUser.mockRejectedValue({
      response: {
        data: {
          error: "Account not found",
        },
      },
    });

    renderLogin();

    await user.type(
      screen.getByPlaceholderText("Enter your email"),
      "unknown@example.com"
    );

    await user.type(
      screen.getByPlaceholderText("Enter your password"),
      "password123"
    );

    await user.click(screen.getByRole("button", { name: "Login" }));

    expect(
      await screen.findByText("Account not found")
    ).toBeInTheDocument();
  });

  // TC-08: General API error
  it("should display the default error message when no backend message exists", async () => {
    const user = userEvent.setup();

    loginUser.mockRejectedValue(new Error("Network Error"));

    renderLogin();

    await user.type(
      screen.getByPlaceholderText("Enter your email"),
      "test@example.com"
    );

    await user.type(
      screen.getByPlaceholderText("Enter your password"),
      "password123"
    );

    await user.click(screen.getByRole("button", { name: "Login" }));

    expect(
      await screen.findByText(
        "Invalid email or password. Please try again."
      )
    ).toBeInTheDocument();
  });

  // TC-09: Loading state
  it("should disable the login button while the request is pending", async () => {
    const user = userEvent.setup();

    let resolveLogin;

    loginUser.mockReturnValue(
      new Promise((resolve) => {
        resolveLogin = resolve;
      })
    );

    renderLogin();

    await user.type(
      screen.getByPlaceholderText("Enter your email"),
      "test@example.com"
    );

    await user.type(
      screen.getByPlaceholderText("Enter your password"),
      "password123"
    );

    await user.click(screen.getByRole("button", { name: "Login" }));

    const loadingButton = screen.getByRole("button", {
      name: "Logging in...",
    });

    expect(loadingButton).toBeDisabled();

    resolveLogin({
      token: "test-token",
      user: { id: 1, name: "Test User" },
    });

    expect(await screen.findByText("Dashboard Page")).toBeInTheDocument();
  });

  // TC-10: Error clearing
  it("should clear the error message when the user starts typing", async () => {
    const user = userEvent.setup();

    loginUser.mockRejectedValue({
      response: {
        data: {
          message: "Invalid credentials",
        },
      },
    });

    renderLogin();

    const email = screen.getByPlaceholderText("Enter your email");

    await user.type(email, "wrong@example.com");

    await user.type(
      screen.getByPlaceholderText("Enter your password"),
      "wrongpassword"
    );

    await user.click(screen.getByRole("button", { name: "Login" }));

    expect(
      await screen.findByText("Invalid credentials")
    ).toBeInTheDocument();

    await user.type(email, "a");

    expect(
      screen.queryByText("Invalid credentials")
    ).not.toBeInTheDocument();
  });

  // TC-11: Register link
  it("should display a link to the registration page", () => {
    renderLogin();

    const registerLink = screen.getByRole("link", {
      name: "Register",
    });

    expect(registerLink).toHaveAttribute("href", "/register");
  });
});
