
import { describe, it, expect, vi, beforeEach } from "vitest";
import {
  render,
  screen,
  fireEvent,
  waitFor,
  cleanup,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import Registration from "./Registration";
import { registerUser } from "../services/api";

vi.mock("../services/api", () => ({
  registerUser: vi.fn(),
}));

const mockNavigate = vi.fn();

vi.mock("react-router-dom", async (importOriginal) => {
  const actual = await importOriginal();

  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

describe("Registration Component Tests", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  const renderRegistration = () => {
    return render(
      <MemoryRouter>
        <Registration />
      </MemoryRouter>
    );
  };

  const fillForm = async (user, overrides = {}) => {
    const data = {
      name: "Ali Khan",
      email: "ali@example.com",
      password: "password123",
      age: "22",
      gender: "Male",
      ...overrides,
    };

    await user.type(
      screen.getByPlaceholderText("Enter your full name"),
      data.name
    );

    await user.type(
      screen.getByPlaceholderText("Enter your email"),
      data.email
    );

    await user.type(
      screen.getByPlaceholderText("Create a password"),
      data.password
    );

    await user.type(
      screen.getByPlaceholderText("Enter your age"),
      data.age
    );

    await user.selectOptions(
      screen.getByRole("combobox"),
      data.gender
    );
  };

  it("TC-01: Should render registration form correctly", () => {
    renderRegistration();

    expect(screen.getByText("Create Your Account")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Enter your full name")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Enter your email")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Create a password")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Enter your age")).toBeInTheDocument();
    expect(screen.getByRole("combobox")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Create Account" })).toBeInTheDocument();
  });

  it("TC-02: Should register successfully with valid data", async () => {
    const user = userEvent.setup();
    registerUser.mockResolvedValue({});

    renderRegistration();
    await fillForm(user);

    await user.click(screen.getByRole("button", { name: "Create Account" }));

    await waitFor(() => {
      expect(registerUser).toHaveBeenCalledWith({
        name: "Ali Khan",
        email: "ali@example.com",
        password: "password123",
        age: 22,
        gender: "Male",
      });
    });

    expect(screen.getByText("Registered! Please login.")).toBeInTheDocument();
  });

  it("TC-03: Should convert age from string to number", async () => {
    const user = userEvent.setup();
    registerUser.mockResolvedValue({});

    renderRegistration();
    await fillForm(user, { age: "25" });

    await user.click(screen.getByRole("button", { name: "Create Account" }));

    await waitFor(() => {
      expect(registerUser).toHaveBeenCalledWith(
        expect.objectContaining({ age: 25 })
      );
    });
  });

  it("TC-04: Should prevent submission when required fields are empty", () => {
    renderRegistration();

    const form = screen
      .getByRole("button", { name: "Create Account" })
      .closest("form");

    expect(form.checkValidity()).toBe(false);
    expect(registerUser).not.toHaveBeenCalled();
  });

  it("TC-05: Should reject invalid email format", () => {
    renderRegistration();

    const email = screen.getByPlaceholderText("Enter your email");

    fireEvent.change(email, {
      target: { value: "invalid-email" },
    });

    expect(email.checkValidity()).toBe(false);
  });

 it("TC-06: Should set minimum password length to 6 characters", async () => {
  const user = userEvent.setup();

  renderRegistration();

  const password = screen.getByPlaceholderText("Create a password");

  await user.type(password, "123");

  expect(password).toHaveAttribute("minlength", "6");
  expect(password).toHaveValue("123");
});

  it("TC-07: Should reject age below 1", () => {
    renderRegistration();

    const age = screen.getByPlaceholderText("Enter your age");

    fireEvent.change(age, {
      target: { value: "0" },
    });

    expect(age.checkValidity()).toBe(false);
  });

  it("TC-08: Should reject age above 120", () => {
    renderRegistration();

    const age = screen.getByPlaceholderText("Enter your age");

    fireEvent.change(age, {
      target: { value: "121" },
    });

    expect(age.checkValidity()).toBe(false);
  });

  it("TC-09: Should display API message when registration fails", async () => {
    const user = userEvent.setup();

    registerUser.mockRejectedValue({
      response: {
        data: { message: "Email already exists" },
      },
    });

    renderRegistration();
    await fillForm(user);

    await user.click(screen.getByRole("button", { name: "Create Account" }));

    expect(await screen.findByText("Email already exists")).toBeInTheDocument();
  });

  it("TC-10: Should display API error field when message is unavailable", async () => {
    const user = userEvent.setup();

    registerUser.mockRejectedValue({
      response: {
        data: { error: "Invalid registration details" },
      },
    });

    renderRegistration();
    await fillForm(user);

    await user.click(screen.getByRole("button", { name: "Create Account" }));

    expect(
      await screen.findByText("Invalid registration details")
    ).toBeInTheDocument();
  });

  it("TC-11: Should display default error when API fails without a message", async () => {
    const user = userEvent.setup();

    registerUser.mockRejectedValue(new Error("Network Error"));

    renderRegistration();
    await fillForm(user);

    await user.click(screen.getByRole("button", { name: "Create Account" }));

    expect(
      await screen.findByText("Registration failed. Please try again.")
    ).toBeInTheDocument();
  });

  it("TC-12: Should display success message after registration", async () => {
    const user = userEvent.setup();

    registerUser.mockResolvedValue({});

    renderRegistration();
    await fillForm(user);

    await user.click(screen.getByRole("button", { name: "Create Account" }));

    expect(
      await screen.findByText("Registered! Please login.")
    ).toBeInTheDocument();
  });

  it("TC-13: Should navigate to login after 1.5 seconds", async () => {
    const user = userEvent.setup();

    registerUser.mockResolvedValue({});

    renderRegistration();
    await fillForm(user);

    await user.click(screen.getByRole("button", { name: "Create Account" }));

    expect(
      await screen.findByText("Registered! Please login.")
    ).toBeInTheDocument();

    await new Promise((resolve) => setTimeout(resolve, 1600));

    expect(mockNavigate).toHaveBeenCalledWith("/login");
  });

  it("TC-14: Should disable submit button while registration is loading", async () => {
    const user = userEvent.setup();

    registerUser.mockImplementation(() => new Promise(() => {}));

    renderRegistration();
    await fillForm(user);

    await user.click(screen.getByRole("button", { name: "Create Account" }));

    expect(
      screen.getByRole("button", { name: "Registering..." })
    ).toBeDisabled();
  });
  
  afterEach(() => {
    cleanup();
  });
});
