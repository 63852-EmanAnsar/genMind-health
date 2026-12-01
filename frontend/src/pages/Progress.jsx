
import { useEffect, useState } from "react";
import {
  FileText,
  RefreshCw,
  Sparkles,
  CalendarDays,
  LoaderCircle,
  TrendingUp,
} from "lucide-react";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

import { Line } from "react-chartjs-2";

import {
  getAISummary,
  generateAISummary,
  getAllAISummaries,
} from "../services/api";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler
);

// Get today's date in local time
const getToday = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

// Format date
const formatDate = (dateString) => {
  if (!dateString) return "Date unavailable";

  const date = new Date(`${dateString}T00:00:00`);

  if (Number.isNaN(date.getTime())) return dateString;

  return date.toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

// Handle API response formats
const getSummaryList = (response) => {
  if (Array.isArray(response)) return response;

  return (
    response?.summaries ||
    response?.data?.summaries ||
    response?.data ||
    []
  );
};

const getSummaryText = (summary) => {
  if (typeof summary === "string") return summary;

  return (
    summary?.summary_text ||
    summary?.summary ||
    summary?.ai_summary ||
    "No summary text available."
  );
};

// Extract steps from AI summary
const getSteps = (summary) => {
  const text = getSummaryText(summary);

  const match = text.match(
    /(?:walked\s+([\d,]+)\s*steps?|steps?\s*[:=]\s*([\d,]+))/i
  );

  if (!match) return 0;

  return Number((match[1] || match[2]).replace(/,/g, "")) || 0;
};

export default function Progress() {
  const [todaySummary, setTodaySummary] = useState(null);
  const [previousSummaries, setPreviousSummaries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const today = getToday();

  // Load today's and previous summaries
  const fetchProgress = async () => {
    setLoading(true);
    setError("");

    try {
      const [todayResponse, allResponse] = await Promise.all([
        getAISummary(today).catch(() => null),
        getAllAISummaries(),
      ]);

      const summaries = getSummaryList(allResponse);

      setPreviousSummaries(
        Array.isArray(summaries) ? summaries : []
      );

      if (todayResponse) {
        const summary =
          todayResponse?.summary ||
          todayResponse?.data?.summary ||
          todayResponse?.data ||
          todayResponse;

        setTodaySummary(
          summary?.summary_text || summary?.summary
            ? summary
            : null
        );
      } else {
        setTodaySummary(null);
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data?.error ||
          "Unable to load your progress. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProgress();
  }, []);

  // Generate today's AI summary
  const handleGenerateSummary = async () => {
    // Prevent duplicate summary generation
    if (generating) return;

    setGenerating(true);
    setError("");
    setMessage("");

    try {
      await generateAISummary(today);

      setMessage(
        "Today's wellness summary was generated successfully."
      );

      await fetchProgress();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data?.error ||
          "Unable to generate your summary. Please try again."
      );
    } finally {
      setGenerating(false);
    }
  };

  // Prepare last seven days
  const chartDays = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - index));

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return {
      date: `${year}-${month}-${day}`,
      label: date.toLocaleDateString("en-US", {
        weekday: "short",
      }),
    };
  });

  const chartData = {
    labels: chartDays.map((day) => day.label),
    datasets: [
      {
        label: "Steps",
        data: chartDays.map((day) => {
          const dailySummary = previousSummaries.find(
            (summary) => summary.date === day.date
          );

          return dailySummary ? getSteps(dailySummary) : 0;
        }),
        borderColor: "#0d9488",
        backgroundColor: "rgba(13, 148, 136, 0.12)",
        fill: true,
        tension: 0.4,
        pointRadius: 4,
        pointHoverRadius: 6,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: "top",
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: "Steps",
        },
      },
      x: {
        grid: {
          display: false,
        },
      },
    },
  };

  const sortedSummaries = [...previousSummaries]
    .filter((summary) => summary.date !== today)
    .sort((a, b) =>
      (b.date || "").localeCompare(a.date || "")
    );

  return (
    <div className="w-full">
      <div className="mx-auto max-w-6xl">

        {/* Page Heading */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">
              My Progress
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Review your wellness journey and AI insights.
            </p>
          </div>

          <button
            onClick={fetchProgress}
            disabled={loading}
            className="flex items-center justify-center gap-2 rounded-xl border border-teal-200 bg-white px-4 py-2.5 text-sm font-medium text-teal-700 hover:bg-teal-50 disabled:opacity-50"
          >
            <RefreshCw size={17} />
            Refresh
          </button>
        </div>

        {/* Messages */}
        {error && (
          <div className="mb-5 rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {message && (
          <div className="mb-5 rounded-xl border border-green-100 bg-green-50 p-4 text-sm text-green-700">
            {message}
          </div>
        )}

        {loading ? (
          <div className="flex items-center justify-center gap-3 py-20 text-slate-500">
            <LoaderCircle className="animate-spin" size={22} />
            Loading your progress...
          </div>
        ) : (
          <div className="space-y-6">

            {/* Today's AI Summary */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-5 flex items-center gap-3">
                <div className="rounded-xl bg-teal-50 p-3 text-teal-700">
                  <Sparkles size={22} />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-slate-800">
                    Today's AI Wellness Summary
                  </h3>

                  <p className="text-sm text-slate-500">
                    {formatDate(today)}
                  </p>
                </div>
              </div>

              {todaySummary ? (
                <div className="rounded-xl bg-slate-50 p-5 text-sm leading-7 text-slate-700">
                  {getSummaryText(todaySummary)}
                </div>
              ) : (
                <div className="rounded-xl bg-slate-50 py-6 text-center">
                  <FileText
                    size={32}
                    className="mx-auto mb-3 text-slate-400"
                  />

                  <p className="mb-4 text-slate-600">
                    No AI wellness summary is available for today.
                  </p>

                  <button
                    onClick={handleGenerateSummary}
                    disabled={generating}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-medium text-white hover:bg-teal-800 disabled:opacity-60"
                  >
                    {generating ? (
                      <>
                        <LoaderCircle
                          size={17}
                          className="animate-spin"
                        />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Sparkles size={17} />
                        Generate AI Summary
                      </>
                    )}
                  </button>
                </div>
              )}
            </section>

            {/* 7-Day Chart */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-xl bg-teal-50 p-3 text-teal-700">
                  <TrendingUp size={22} />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-slate-800">
                    7-Day Progress
                  </h3>

                  <p className="text-sm text-slate-500">
                    Daily steps from your AI summaries
                  </p>
                </div>
              </div>

              <div className="h-72">
                <Line data={chartData} options={chartOptions} />
              </div>
            </section>

            {/* Previous Summaries */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-xl bg-teal-50 p-3 text-teal-700">
                  <CalendarDays size={22} />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-slate-800">
                    Previous Summaries
                  </h3>

                  <p className="text-sm text-slate-500">
                    Your saved AI wellness reports
                  </p>
                </div>
              </div>

              {sortedSummaries.length === 0 ? (
                <div className="py-10 text-center text-slate-500">
                  <FileText
                    size={32}
                    className="mx-auto mb-3 text-slate-300"
                  />

                  <p>No previous summaries found.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {sortedSummaries.map((summary, index) => (
                    <div
                      key={summary.summary_id || summary.date || index}
                      className="rounded-xl border border-slate-100 p-5 transition hover:border-teal-200"
                    >
                      <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                        <h4 className="font-semibold text-slate-800">
                          {formatDate(summary.date)}
                        </h4>

                        <span className="w-fit rounded-full bg-teal-50 px-3 py-1 text-xs font-medium text-teal-700">
                          AI Summary
                        </span>
                      </div>

                      <p className="text-sm leading-6 text-slate-600">
                        {getSummaryText(summary)}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
