
import {
  describe,
  it,
  expect,
  vi,
  beforeEach,
  afterEach,
} from "vitest";

import {
  render,
  screen,
  fireEvent,
  waitFor,
  cleanup,
} from "@testing-library/react";

import { MemoryRouter } from "react-router-dom";
import Dashboard from "./Dashboard";
import { getDashboard } from "../services/api";

// Mock API
vi.mock("../services/api", () => ({
  getDashboard: vi.fn(),
}));

// Mock navigation
const mockNavigate = vi.fn();

vi.mock("react-router-dom", async (importOriginal) => {
  const actual = await importOriginal();

  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

// Mock Chart.js component
vi.mock("react-chartjs-2", () => ({
  Line: () => <div data-testid="activity-chart">Activity Chart</div>,
}));

describe("Dashboard Component Tests", () => {
  let alertMock;

  beforeEach(() => {
    vi.clearAllMocks();

    localStorage.clear();

    alertMock = vi.spyOn(window, "alert").mockImplementation(() => {});

    localStorage.setItem(
      "user",
      JSON.stringify({
        name: "Ali Khan",
        email: "ali@example.com",
      })
    );

    getDashboard.mockResolvedValue({
      summary: {
        total_steps: 8500,
        total_calories: 450,
        total_exercise_min: 45,
        total_sleep_hours: 8,
        total_water_ml: 1800,
      },
    });
  });

  afterEach(() => {
    cleanup();
    alertMock.mockRestore();
  });

  const renderDashboard = () => {
    return render(
      <MemoryRouter>
        <Dashboard />
      </MemoryRouter>
    );
  };

 
  // TC-01
  it("TC-01: Should display loading message initially", () => {
    getDashboard.mockImplementation(() => new Promise(() => {}));

    renderDashboard();

    expect(screen.getByText("Loading dashboard...")).toBeInTheDocument();
  });


  // TC-02
it("TC-02: Should display dashboard data after successful API response", async () => {
  renderDashboard();

  expect(await screen.findByText("8,500")).toBeInTheDocument();
  expect(screen.getByText("450", { exact: true })).toBeInTheDocument();

  const exerciseText = screen.getByText(/Exercise:/);
  expect(exerciseText.textContent).toContain("45");
  expect(exerciseText.textContent).toContain("min");

  const sleepHeading = screen.getByText("Sleep");
  expect(sleepHeading.parentElement.querySelector("h2").textContent).toContain("8");

  expect(screen.getByText("1800")).toBeInTheDocument();
});

  
// TC-03
it("TC-03: Should display zero values when API returns empty data", async () => {
  getDashboard.mockResolvedValue({ summary: {} });

  renderDashboard();

  await screen.findByText("Daily Steps");

  const stepsHeading = screen.getByText("Daily Steps");
  expect(stepsHeading.parentElement.querySelector("h2").textContent.trim()).toBe("0");

  const caloriesHeading = screen.getByText("Calories Burned");
  expect(caloriesHeading.parentElement.querySelector("h2").textContent.trim()).toBe("0 kcal");

  const exerciseText = screen.getByText(/Exercise:/);
  expect(exerciseText.textContent).toContain("0");
  expect(exerciseText.textContent).toContain("min");

  const sleepHeading = screen.getByText("Sleep");
  expect(sleepHeading.parentElement.querySelector("h2").textContent.trim()).toBe("0 hrs");

  const waterHeading = screen.getByText("Water Intake");
  expect(waterHeading.parentElement.querySelector("h2").textContent.trim()).toBe("0");
});

  // TC-04
  it("TC-04: Should display user's name", async () => {
    renderDashboard();

    expect(await screen.findByText("Hello, Ali Khan!")).toBeInTheDocument();
  });

  // TC-05
  it("TC-05: Should display User when name is unavailable", async () => {
    localStorage.setItem("user", JSON.stringify({}));

    renderDashboard();

    expect(await screen.findByText("Hello, User!")).toBeInTheDocument();
  });

  // TC-06
  it("TC-06: Should display alert when API request fails", async () => {
    getDashboard.mockRejectedValue(
      new Error("Network Error")
    );

    renderDashboard();

    await waitFor(() => {
      expect(alertMock).toHaveBeenCalledWith(
        "Cannot connect to the backend. Please check that the server is running."
      );
    });
  });

  // TC-07
  it("TC-07: Should remove token and user when API returns 401", async () => {
    localStorage.setItem("token", "test-token");

    getDashboard.mockRejectedValue({
      response: {
        status: 401,
      },
    });

    renderDashboard();

    await waitFor(() => {
      expect(localStorage.getItem("token")).toBeNull();
      expect(localStorage.getItem("user")).toBeNull();
    });
  });

  // TC-08
  it("TC-08: Should redirect to login when API returns 401", async () => {
    getDashboard.mockRejectedValue({
      response: {
        status: 401,
      },
    });

    renderDashboard();

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith("/login", {
        replace: true,
      });
    });
  });

  // TC-09
  it("TC-09: Should logout and redirect to login", async () => {
    localStorage.setItem("token", "test-token");

    renderDashboard();

    await screen.findByText("Hello, Ali Khan!");

    fireEvent.click(screen.getByRole("button", { name: "Profile menu" }));

    fireEvent.click(screen.getByText("Logout"));

    expect(localStorage.getItem("token")).toBeNull();
    expect(localStorage.getItem("user")).toBeNull();

    expect(mockNavigate).toHaveBeenCalledWith("/login", {
      replace: true,
    });
  });

  // TC-10
  it("TC-10: Should display profile information when profile button is clicked", async () => {
    renderDashboard();

    await screen.findByText("Hello, Ali Khan!");

    fireEvent.click(screen.getByRole("button", { name: "Profile menu" }));

    expect(screen.getByText("ali@example.com")).toBeInTheDocument();
    expect(screen.getByText("Logout")).toBeInTheDocument();
  });

  // TC-11
  it("TC-11: Should display notifications when notification button is clicked", async () => {
    renderDashboard();

    await screen.findByText("Hello, Ali Khan!");

    fireEvent.click(screen.getByRole("button", { name: "Notifications" }));

    expect(screen.getByText("Welcome to GenMind!")).toBeInTheDocument();
    expect(screen.getByText("No new notifications")).toBeInTheDocument();
  });

  // TC-12
  it("TC-12: Should close notifications when close button is clicked", async () => {
    renderDashboard();

    await screen.findByText("Hello, Ali Khan!");

    fireEvent.click(screen.getByRole("button", { name: "Notifications" }));

    expect(screen.getByText("Welcome to GenMind!")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Close notifications" }));

    expect(screen.queryByText("Welcome to GenMind!")).not.toBeInTheDocument();
  });

  // TC-13
  it("TC-13: Should join challenge and save status in localStorage", async () => {
    renderDashboard();

    await screen.findByText("Hello, Ali Khan!");

    fireEvent.click(screen.getByRole("button", { name: "Join Challenge" }));

    expect(localStorage.getItem("weekendChallengeJoined")).toBe("true");
    expect(screen.getByText("Challenge joined")).toBeInTheDocument();
  });

  // TC-14
  it("TC-14: Should leave challenge and update localStorage", async () => {
    localStorage.setItem("weekendChallengeJoined", "true");

    renderDashboard();

    await screen.findByText("Hello, Ali Khan!");

    fireEvent.click(screen.getByRole("button", { name: "Leave Challenge" }));

    expect(localStorage.getItem("weekendChallengeJoined")).toBe("false");
    expect(screen.getByText("Join this challenge")).toBeInTheDocument();
  });

  // TC-15
  it("TC-15: Should render weekly activity chart", async () => {
    renderDashboard();

    expect(await screen.findByTestId("activity-chart")).toBeInTheDocument();
  });

  // TC-16
  it("TC-16: Should display water intake information", async () => {
    renderDashboard();

    await screen.findByText("Water Intake");

    expect(screen.getByText("1800")).toBeInTheDocument();
    expect(screen.getByText("ml / 2000 ml")).toBeInTheDocument();
  });
});
