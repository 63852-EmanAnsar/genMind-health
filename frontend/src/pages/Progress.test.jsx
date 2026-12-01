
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

import Progress from "./Progress";

import {
  getAISummary,
  generateAISummary,
  getAllAISummaries,
} from "../services/api";

// Mock API functions
vi.mock("../services/api", () => ({
  getAISummary: vi.fn(),
  generateAISummary: vi.fn(),
  getAllAISummaries: vi.fn(),
}));

// Mock Chart.js component
vi.mock("react-chartjs-2", () => ({
  Line: () => <div data-testid="progress-chart">Progress Chart</div>,
}));

describe("Progress Component Tests", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    getAISummary.mockResolvedValue(null);
    generateAISummary.mockResolvedValue({});
    getAllAISummaries.mockResolvedValue([]);
  });

  afterEach(() => {
    cleanup();
  });

  const renderProgress = () => render(<Progress />);

  // TC-01
  it("TC-01: Should display loading message initially", () => {
    getAISummary.mockImplementation(() => new Promise(() => {}));
    getAllAISummaries.mockImplementation(() => new Promise(() => {}));

    renderProgress();

    expect(screen.getByText("Loading your progress...")).toBeInTheDocument();
  });

  // TC-02
  it("TC-02: Should display today's AI wellness summary", async () => {
    getAISummary.mockResolvedValue({
      summary: {
        summary_text: "You walked 5,000 steps today.",
      },
    });

    renderProgress();

    expect(
      await screen.findByText("You walked 5,000 steps today.")
    ).toBeInTheDocument();
  });

  // TC-03
  it("TC-03: Should display empty message when today's summary is unavailable", async () => {
    renderProgress();

    expect(
      await screen.findByText(
        "No AI wellness summary is available for today."
      )
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: "Generate AI Summary" })
    ).toBeInTheDocument();
  });

  // TC-04
  it("TC-04: Should display previous summaries", async () => {
    getAllAISummaries.mockResolvedValue([
      {
        date: "2026-11-28",
        summary_text: "Older wellness report",
      },
      {
        date: "2026-11-29",
        summary_text: "Newer wellness report",
      },
    ]);

    renderProgress();

    expect(
      await screen.findByText("Older wellness report")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Newer wellness report")
    ).toBeInTheDocument();
  });

  // TC-05
  it("TC-05: Should sort previous summaries by newest date first", async () => {
    getAllAISummaries.mockResolvedValue([
      {
        date: "2026-11-27",
        summary_text: "Older report",
      },
      {
        date: "2026-11-29",
        summary_text: "Newest report",
      },
    ]);

    renderProgress();

    const newest = await screen.findByText("Newest report");
    const older = screen.getByText("Older report");

    expect(
      newest.compareDocumentPosition(older) &
        Node.DOCUMENT_POSITION_FOLLOWING
    ).toBeTruthy();
  });

  // TC-06
  it("TC-06: Should display message when no previous summaries exist", async () => {
    renderProgress();

    expect(
      await screen.findByText("No previous summaries found.")
    ).toBeInTheDocument();
  });

  // TC-07
  it("TC-07: Should render the 7-day progress chart", async () => {
    renderProgress();

    expect(
      await screen.findByTestId("progress-chart")
    ).toBeInTheDocument();
  });

  // TC-08
  it("TC-08: Should refresh progress when Refresh button is clicked", async () => {
    renderProgress();

    await screen.findByText("No previous summaries found.");

    expect(getAISummary).toHaveBeenCalledTimes(1);
    expect(getAllAISummaries).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole("button", { name: /Refresh/ }));

    await waitFor(() => {
      expect(getAISummary).toHaveBeenCalledTimes(2);
      expect(getAllAISummaries).toHaveBeenCalledTimes(2);
    });
  });

  // TC-09
  it("TC-09: Should generate today's AI summary successfully", async () => {
    getAISummary.mockResolvedValue(null);

    renderProgress();

    fireEvent.click(
      await screen.findByRole("button", { name: "Generate AI Summary" })
    );

    expect(
      await screen.findByText(
        "Today's wellness summary was generated successfully."
      )
    ).toBeInTheDocument();

    expect(generateAISummary).toHaveBeenCalledTimes(1);
  });

  // TC-10
  it("TC-10: Should show Generating state while summary is being generated", async () => {
    let resolveGeneration;

    generateAISummary.mockImplementation(
      () =>
        new Promise((resolve) => {
          resolveGeneration = resolve;
        })
    );

    renderProgress();

    fireEvent.click(
      await screen.findByRole("button", { name: "Generate AI Summary" })
    );

    expect(await screen.findByText("Generating...")).toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: /Generating/ })
    ).toBeDisabled();

    resolveGeneration({});

    expect(
      await screen.findByText(
        "Today's wellness summary was generated successfully."
      )
    ).toBeInTheDocument();
  });

  // TC-11
  it("TC-11: Should display error when AI summary generation fails", async () => {
    generateAISummary.mockRejectedValue({
      response: {
        data: {
          message: "AI generation failed",
        },
      },
    });

    renderProgress();

    fireEvent.click(
      await screen.findByRole("button", { name: "Generate AI Summary" })
    );

    expect(
      await screen.findByText("AI generation failed")
    ).toBeInTheDocument();
  });

  // TC-12
  it("TC-12: Should display error when progress loading fails", async () => {
    getAllAISummaries.mockRejectedValue({
      response: {
        data: {
          message: "Server unavailable",
        },
      },
    });

    renderProgress();

    expect(
      await screen.findByText("Server unavailable")
    ).toBeInTheDocument();
  });

  // TC-13
  it("TC-13: Should still load previous summaries if today's summary API fails", async () => {
    getAISummary.mockRejectedValue(new Error("Today's summary unavailable"));

    getAllAISummaries.mockResolvedValue([
      {
        date: "2026-11-28",
        summary_text: "Previous saved report",
      },
    ]);

    renderProgress();

    expect(
      await screen.findByText("Previous saved report")
    ).toBeInTheDocument();

    expect(
      screen.getByText("No AI wellness summary is available for today.")
    ).toBeInTheDocument();
  });

  // TC-14
  it("TC-14: Should display fallback text when previous summary text is missing", async () => {
    getAllAISummaries.mockResolvedValue([
      {
        date: "2026-11-28",
      },
    ]);

    renderProgress();

    expect(
      await screen.findByText("No summary text available.")
    ).toBeInTheDocument();
  });
});
