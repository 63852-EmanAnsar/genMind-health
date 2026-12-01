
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

import TrackWellness from "./TrackWellness";

import {
  addSleep,
  addWater,
  addActivity,
  addExercise,
} from "../services/api";

// Mock API functions
vi.mock("../services/api", () => ({
  addSleep: vi.fn(),
  addWater: vi.fn(),
  addActivity: vi.fn(),
  addExercise: vi.fn(),
}));

describe("TrackWellness Component Tests", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    addSleep.mockResolvedValue({});
    addWater.mockResolvedValue({});
    addActivity.mockResolvedValue({});
    addExercise.mockResolvedValue({});
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  const renderTrackWellness = () => render(<TrackWellness />);

  // TC-01
  it("TC-01: Should display Sleep form initially", () => {
    renderTrackWellness();

    expect(screen.getByText("Track Your Wellness")).toBeInTheDocument();
    expect(screen.getByText("Sleep Record")).toBeInTheDocument();
    expect(screen.getByLabelText("Sleep Date")).toBeInTheDocument();
    expect(screen.getByLabelText("Bedtime")).toBeInTheDocument();
    expect(screen.getByLabelText("Wake-up Time")).toBeInTheDocument();
    expect(screen.getByLabelText("Hours Slept")).toBeInTheDocument();
  });

  // TC-02
  it("TC-02: Should display Water form when Water tab is clicked", () => {
    renderTrackWellness();

    fireEvent.click(screen.getByRole("button", { name: "Water" }));

    expect(screen.getByText("Water Record")).toBeInTheDocument();
    expect(screen.getByLabelText("Record Date")).toBeInTheDocument();
    expect(screen.getByLabelText("Water Amount (ml)")).toBeInTheDocument();
  });

  // TC-03
  it("TC-03: Should display Activity form when Activity tab is clicked", () => {
    renderTrackWellness();

    fireEvent.click(screen.getByRole("button", { name: "Activity" }));

    expect(screen.getByText("Activity Record")).toBeInTheDocument();
    expect(screen.getByLabelText("Activity Date")).toBeInTheDocument();
    expect(screen.getByLabelText("Activity Type")).toBeInTheDocument();
    expect(screen.getByLabelText("Steps")).toBeInTheDocument();
    expect(screen.getByLabelText("Duration (minutes)")).toBeInTheDocument();
  });

  // TC-04
  it("TC-04: Should display Exercise form when Exercise tab is clicked", () => {
    renderTrackWellness();

    fireEvent.click(screen.getByRole("button", { name: "Exercise" }));

    expect(screen.getByText("Exercise Record")).toBeInTheDocument();
    expect(screen.getByLabelText("Exercise Date")).toBeInTheDocument();
    expect(screen.getByLabelText("Exercise Type")).toBeInTheDocument();
    expect(screen.getByLabelText("Duration (minutes)")).toBeInTheDocument();
    expect(screen.getByLabelText("Calories Burned")).toBeInTheDocument();
  });

  // TC-05
  it("TC-05: Should save Sleep record successfully", async () => {
    renderTrackWellness();

    fireEvent.click(screen.getByRole("button", { name: "Save Record" }));

    await waitFor(() => {
      expect(addSleep).toHaveBeenCalledWith(
        expect.objectContaining({
          hours_slept: 8,
          sleep_time: "23:00",
          wake_time: "07:00",
        })
      );
    });

    expect(
      await screen.findByText(
        "Your wellness record has been saved successfully!"
      )
    ).toBeInTheDocument();
  });

  // TC-06
  it("TC-06: Should save Water record successfully", async () => {
    renderTrackWellness();

    fireEvent.click(screen.getByRole("button", { name: "Water" }));

    fireEvent.click(screen.getByRole("button", { name: "Save Record" }));

    await waitFor(() => {
      expect(addWater).toHaveBeenCalledWith(
        expect.objectContaining({
          amount_ml: 250,
        })
      );
    });

    expect(
      await screen.findByText(
        "Your wellness record has been saved successfully!"
      )
    ).toBeInTheDocument();
  });

  // TC-07
  it("TC-07: Should save Activity record successfully", async () => {
    renderTrackWellness();

    fireEvent.click(screen.getByRole("button", { name: "Activity" }));

    fireEvent.click(screen.getByRole("button", { name: "Save Record" }));

    await waitFor(() => {
      expect(addActivity).toHaveBeenCalledWith(
        expect.objectContaining({
          activity_type: "Walking",
          steps: 5000,
          duration_minutes: 45,
        })
      );
    });

    expect(
      await screen.findByText(
        "Your wellness record has been saved successfully!"
      )
    ).toBeInTheDocument();
  });

  // TC-08
  it("TC-08: Should save Exercise record successfully", async () => {
    renderTrackWellness();

    fireEvent.click(screen.getByRole("button", { name: "Exercise" }));

    fireEvent.click(screen.getByRole("button", { name: "Save Record" }));

    await waitFor(() => {
      expect(addExercise).toHaveBeenCalledWith(
        expect.objectContaining({
          exercise_type: "Running",
          duration_minutes: 30,
          calories_burned: 250,
        })
      );
    });

    expect(
      await screen.findByText(
        "Your wellness record has been saved successfully!"
      )
    ).toBeInTheDocument();
  });

  // TC-09
  it("TC-09: Should display error when Sleep API fails", async () => {
    addSleep.mockRejectedValue({
      response: {
        data: {
          message: "Sleep record failed",
        },
      },
    });

    renderTrackWellness();

    fireEvent.click(screen.getByRole("button", { name: "Save Record" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Sleep record failed"
    );
  });

  // TC-10
  it("TC-10: Should display error when Water API fails", async () => {
    addWater.mockRejectedValue({
      response: {
        data: {
          message: "Water record failed",
        },
      },
    });

    renderTrackWellness();

    fireEvent.click(screen.getByRole("button", { name: "Water" }));

    fireEvent.click(screen.getByRole("button", { name: "Save Record" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Water record failed"
    );
  });

  // TC-11
  it("TC-11: Should display error when Activity API fails", async () => {
    addActivity.mockRejectedValue({
      response: {
        data: {
          message: "Activity record failed",
        },
      },
    });

    renderTrackWellness();

    fireEvent.click(screen.getByRole("button", { name: "Activity" }));

    fireEvent.click(screen.getByRole("button", { name: "Save Record" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Activity record failed"
    );
  });

  // TC-12
  it("TC-12: Should display error when Exercise API fails", async () => {
    addExercise.mockRejectedValue({
      response: {
        data: {
          message: "Exercise record failed",
        },
      },
    });

    renderTrackWellness();

    fireEvent.click(screen.getByRole("button", { name: "Exercise" }));

    fireEvent.click(screen.getByRole("button", { name: "Save Record" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Exercise record failed"
    );
  });

  // TC-13
  it("TC-13: Should display saving state while saving a record", async () => {
    let resolveSave;

    addSleep.mockImplementation(
      () =>
        new Promise((resolve) => {
          resolveSave = resolve;
        })
    );

    renderTrackWellness();

    fireEvent.click(screen.getByRole("button", { name: "Save Record" }));

    expect(await screen.findByText("Saving...")).toBeInTheDocument();

    resolveSave({});

    await waitFor(() => {
      expect(addSleep).toHaveBeenCalledTimes(1);
    });
  });

  // TC-14
  it("TC-14: Should reset Sleep form after successful save", async () => {
    renderTrackWellness();

    fireEvent.change(screen.getByLabelText("Hours Slept"), {
      target: { value: "6" },
    });

    fireEvent.click(screen.getByRole("button", { name: "Save Record" }));

    await screen.findByText(
      "Your wellness record has been saved successfully!"
    );

    expect(screen.getByLabelText("Hours Slept")).toHaveValue(8);
  });

  // TC-15
  it("TC-15: Should clear success message when an input changes", async () => {
    renderTrackWellness();

    fireEvent.click(screen.getByRole("button", { name: "Save Record" }));

    expect(
      await screen.findByText(
        "Your wellness record has been saved successfully!"
      )
    ).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Hours Slept"), {
      target: { value: "7" },
    });

    expect(
      screen.queryByText(
        "Your wellness record has been saved successfully!"
      )
    ).not.toBeInTheDocument();
  });
});
