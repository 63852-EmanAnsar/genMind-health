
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

import MyGoals from "./MyGoals";

import {
  createGoal,
  getGoals,
  updateGoalStatus,
  deleteGoal,
} from "../services/api";

// Mock API functions
vi.mock("../services/api", () => ({
  createGoal: vi.fn(),
  getGoals: vi.fn(),
  updateGoalStatus: vi.fn(),
  deleteGoal: vi.fn(),
}));

describe("MyGoals Component Tests", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    getGoals.mockResolvedValue([]);
    createGoal.mockResolvedValue({});
    updateGoalStatus.mockResolvedValue({});
    deleteGoal.mockResolvedValue({});
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  const renderMyGoals = () => render(<MyGoals />);

  const sampleGoals = [
    {
      goal_id: 1,
      goal_type: "Water",
      target_value: 2000,
      start_date: "2026-11-28",
      end_date: "2026-12-10",
      status: "Active",
    },
    {
      goal_id: 2,
      goal_type: "Sleep",
      target_value: 8,
      start_date: "2026-11-28",
      end_date: "2026-12-10",
      status: "Completed",
    },
    {
      goal_id: 3,
      goal_type: "Steps",
      target_value: 10000,
      start_date: "2026-11-28",
      end_date: "2026-12-10",
      status: "Cancelled",
    },
  ];

  // TC-01
  it("TC-01: Should display loading message initially", () => {
    getGoals.mockImplementation(() => new Promise(() => {}));

    renderMyGoals();

    expect(screen.getByText("Loading goals...")).toBeInTheDocument();
  });

  // TC-02
  it("TC-02: Should display empty message when no goals exist", async () => {
    renderMyGoals();

    expect(await screen.findByText("No goals yet")).toBeInTheDocument();

    expect(
      screen.getByText("Create your first wellness goal to get started.")
    ).toBeInTheDocument();
  });

  // TC-03
  it("TC-03: Should display all goals returned by API", async () => {
    getGoals.mockResolvedValue(sampleGoals);

    renderMyGoals();

    expect(await screen.findByText("Water")).toBeInTheDocument();
    expect(screen.getByText("Sleep")).toBeInTheDocument();
    expect(screen.getByText("Steps")).toBeInTheDocument();
  });

  // TC-04
  it("TC-04: Should display correct goal statistics", async () => {
    getGoals.mockResolvedValue(sampleGoals);

    renderMyGoals();

    await screen.findByText("Water");

    const activeHeading = screen.getByText("Active Goals");
    const completedHeading = screen.getByText("Completed Goals");
    const cancelledHeading = screen.getByText("Cancelled Goals");

    expect(activeHeading.nextElementSibling.textContent).toBe("1");
    expect(completedHeading.nextElementSibling.textContent).toBe("1");
    expect(cancelledHeading.nextElementSibling.textContent).toBe("1");
  });

  // TC-05
  it("TC-05: Should display error when goals API fails", async () => {
    getGoals.mockRejectedValue({
      response: {
        data: {
          message: "Unable to fetch goals",
        },
      },
    });

    renderMyGoals();

    expect(
      await screen.findByText("Unable to fetch goals")
    ).toBeInTheDocument();
  });

  // TC-06
  it("TC-06: Should open goal form when Add Goal button is clicked", async () => {
    renderMyGoals();

    await screen.findByText("No goals yet");

    fireEvent.click(screen.getByRole("button", { name: "Add Goal" }));

    expect(screen.getByText("Create a New Goal")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Save Goal" })).toBeInTheDocument();
  });

  // TC-07
  it("TC-07: Should close goal form when Close Form button is clicked", async () => {
    renderMyGoals();

    await screen.findByText("No goals yet");

    fireEvent.click(screen.getByRole("button", { name: "Add Goal" }));

    fireEvent.click(screen.getByRole("button", { name: "Close Form" }));

    expect(screen.queryByText("Create a New Goal")).not.toBeInTheDocument();
  });

  

// TC-08
it("TC-08: Should create a new goal successfully", async () => {
  getGoals.mockResolvedValue([]);

  renderMyGoals();

  await screen.findByText("No goals yet");

  fireEvent.click(screen.getByRole("button", { name: "Add Goal" }));

  fireEvent.change(screen.getByRole("combobox"), {
    target: { value: "Steps" },
  });

  fireEvent.change(screen.getByPlaceholderText("Enter target value"), {
    target: { value: "10000" },
  });

  fireEvent.change(document.querySelector('input[name="end_date"]'), {
    target: { value: "2026-12-20" },
  });

  fireEvent.click(screen.getByRole("button", { name: "Save Goal" }));

  await waitFor(() => {
    expect(createGoal).toHaveBeenCalledWith(
      expect.objectContaining({
        goal_type: "Steps",
        target_value: 10000,
        end_date: "2026-12-20",
      })
    );
  });

  expect(
    await screen.findByText("Goal created successfully!")
  ).toBeInTheDocument();
});
// TC-09
it("TC-09: Should display saving state while creating a goal", async () => {
  let resolveCreate;

  createGoal.mockImplementation(
    () =>
      new Promise((resolve) => {
        resolveCreate = resolve;
      })
  );

  renderMyGoals();

  await screen.findByText("No goals yet");

  fireEvent.click(screen.getByRole("button", { name: "Add Goal" }));

  fireEvent.change(screen.getByPlaceholderText("Enter target value"), {
    target: { value: "2000" },
  });

  fireEvent.change(document.querySelector('input[name="end_date"]'), {
    target: { value: "2026-12-20" },
  });

  fireEvent.click(screen.getByRole("button", { name: "Save Goal" }));

  expect(await screen.findByText("Saving...")).toBeInTheDocument();

  resolveCreate({});

  await waitFor(() => {
    expect(createGoal).toHaveBeenCalledTimes(1);
  });
});
// TC-10
it("TC-10: Should display error when goal creation fails", async () => {
  createGoal.mockRejectedValue({
    response: {
      data: {
        message: "Goal creation failed",
      },
    },
  });

  renderMyGoals();

  await screen.findByText("No goals yet");

  fireEvent.click(screen.getByRole("button", { name: "Add Goal" }));

  fireEvent.change(screen.getByPlaceholderText("Enter target value"), {
    target: { value: "2000" },
  });

  fireEvent.change(document.querySelector('input[name="end_date"]'), {
    target: { value: "2026-12-20" },
  });

  fireEvent.click(screen.getByRole("button", { name: "Save Goal" }));

  expect(
    await screen.findByText("Goal creation failed")
  ).toBeInTheDocument();
});
  // TC-11
  it("TC-11: Should mark an active goal as completed", async () => {
    getGoals.mockResolvedValue(sampleGoals);

    renderMyGoals();

    await screen.findByText("Water");

    fireEvent.click(screen.getByRole("button", { name: "Mark Completed" }));

    await waitFor(() => {
      expect(updateGoalStatus).toHaveBeenCalledWith(1, "Completed");
    });

    expect(
      await screen.findByText("Goal marked as completed!")
    ).toBeInTheDocument();
  });

  // TC-12
  it("TC-12: Should cancel an active goal", async () => {
    getGoals.mockResolvedValue(sampleGoals);

    renderMyGoals();

    await screen.findByText("Water");

    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));

    await waitFor(() => {
      expect(updateGoalStatus).toHaveBeenCalledWith(1, "Cancelled");
    });

    expect(
      await screen.findByText("Goal cancelled successfully!")
    ).toBeInTheDocument();
  });

  // TC-13
  it("TC-13: Should delete a goal after confirmation", async () => {
    vi.spyOn(window, "confirm").mockReturnValue(true);

    getGoals.mockResolvedValue(sampleGoals);

    renderMyGoals();

    await screen.findByText("Water");

    const deleteButtons = screen.getAllByRole("button", { name: "Delete" });

    fireEvent.click(deleteButtons[0]);

    await waitFor(() => {
      expect(window.confirm).toHaveBeenCalledWith(
        "Are you sure you want to delete this goal?"
      );

      expect(deleteGoal).toHaveBeenCalledWith(1);
    });

    expect(
      await screen.findByText("Goal deleted successfully!")
    ).toBeInTheDocument();
  });

  // TC-14
  it("TC-14: Should not delete a goal when confirmation is cancelled", async () => {
    vi.spyOn(window, "confirm").mockReturnValue(false);

    getGoals.mockResolvedValue(sampleGoals);

    renderMyGoals();

    await screen.findByText("Water");

    fireEvent.click(screen.getAllByRole("button", { name: "Delete" })[0]);

    expect(deleteGoal).not.toHaveBeenCalled();
  });

  // TC-15
  it("TC-15: Should hide status actions for completed and cancelled goals", async () => {
    getGoals.mockResolvedValue(sampleGoals);

    renderMyGoals();

    await screen.findByText("Water");

    expect(screen.getAllByRole("button", { name: "Mark Completed" })).toHaveLength(1);
    expect(screen.getAllByRole("button", { name: "Cancel" })).toHaveLength(1);
    expect(screen.getAllByRole("button", { name: "Delete" })).toHaveLength(3);
  });
});
