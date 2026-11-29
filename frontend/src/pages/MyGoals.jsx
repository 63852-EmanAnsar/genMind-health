
import { useEffect, useState } from "react";
import {
  Target,
  Plus,
  CalendarDays,
  CheckCircle2,
  XCircle,
  Trash2,
  Flag,
  X,
  Loader2,
  AlertCircle,
} from "lucide-react";

import {
  createGoal,
  getGoals,
  updateGoalStatus,
  deleteGoal,
} from "../services/api";

const initialForm = {
  goal_type: "Water",
  target_value: "",
  start_date: new Date().toISOString().slice(0, 10),
  end_date: "",
};

const statusStyles = {
  Active: "bg-blue-50 text-blue-700",
  Completed: "bg-emerald-50 text-emerald-700",
  Cancelled: "bg-red-50 text-red-700",
};

export default function MyGoals() {
  const [goals, setGoals] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [actionId, setActionId] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Load goals
  const fetchGoals = async () => {
    try {
      setError("");

      const response = await getGoals();

      const goalList = Array.isArray(response)
        ? response
        : response?.goals ||
          response?.data?.goals ||
          response?.data ||
          [];

      setGoals(Array.isArray(goalList) ? goalList : []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data?.error ||
          "Unable to load goals. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGoals();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  // Create goal
  const handleCreateGoal = async (event) => {
    event.preventDefault();

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      await createGoal({
        ...form,
        target_value: Number(form.target_value),
      });

      setForm({
        ...initialForm,
        start_date: new Date().toISOString().slice(0, 10),
      });

      setShowForm(false);
      setSuccess("Goal created successfully!");

      await fetchGoals();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data?.error ||
          "Unable to create goal. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  // Update goal status
  const handleStatusChange = async (goalId, status) => {
    setActionId(goalId);
    setError("");
    setSuccess("");

    try {
      await updateGoalStatus(goalId, status);

      setSuccess(
        status === "Completed"
          ? "Goal marked as completed!"
          : "Goal cancelled successfully!"
      );

      await fetchGoals();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data?.error ||
          "Unable to update goal status."
      );
    } finally {
      setActionId(null);
    }
  };

  // Delete goal
  const handleDelete = async (goalId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this goal?"
    );

    if (!confirmed) return;

    setActionId(goalId);
    setError("");
    setSuccess("");

    try {
      await deleteGoal(goalId);

      setSuccess("Goal deleted successfully!");
      await fetchGoals();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data?.error ||
          "Unable to delete goal."
      );
    } finally {
      setActionId(null);
    }
  };

  const getGoalId = (goal) => goal.goal_id ?? goal.id;

  const getStatus = (goal) => goal.status || "Active";

  const activeCount = goals.filter(
    (goal) => getStatus(goal).toLowerCase() === "active"
  ).length;

  const completedCount = goals.filter(
    (goal) => getStatus(goal).toLowerCase() === "completed"
  ).length;

  const cancelledCount = goals.filter(
    (goal) => getStatus(goal).toLowerCase() === "cancelled"
  ).length;

  return (
    <div className="w-full">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <section className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-medium text-teal-600">
              GENMIND WELLNESS
            </p>

            <h2 className="mt-2 text-2xl font-bold text-slate-800 sm:text-3xl">
              My Goals
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Set personal wellness targets and track your progress.
            </p>
          </div>

          <button
            onClick={() => {
              setShowForm(!showForm);
              setError("");
              setSuccess("");
            }}
            className="flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-700"
          >
            {showForm ? <X size={18} /> : <Plus size={18} />}
            {showForm ? "Close Form" : "Add Goal"}
          </button>
        </section>

        {/* Messages */}
        {error && (
          <div
            role="alert"
            className="mb-5 flex items-center gap-3 rounded-xl bg-red-50 p-4 text-sm text-red-700"
          >
            <AlertCircle size={19} />
            {error}
          </div>
        )}

        {success && (
          <div
            role="status"
            className="mb-5 flex items-center gap-3 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-700"
          >
            <CheckCircle2 size={19} />
            {success}
          </div>
        )}

        {/* Goal Form */}
        {showForm && (
          <section className="mb-7 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-7">
            <h3 className="mb-6 text-lg font-bold text-slate-800">
              Create a New Goal
            </h3>

            <form onSubmit={handleCreateGoal}>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Goal Type
                  </label>

                  <select
                    name="goal_type"
                    value={form.goal_type}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/10"
                    required
                  >
                    <option value="Water">Water</option>
                    <option value="Sleep">Sleep</option>
                    <option value="Steps">Steps</option>
                    <option value="Exercise">Exercise</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Target Value
                  </label>

                  <input
                    type="number"
                    name="target_value"
                    value={form.target_value}
                    onChange={handleChange}
                    min="1"
                    step="any"
                    placeholder="Enter target value"
                    className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/10"
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Start Date
                  </label>

                  <input
                    type="date"
                    name="start_date"
                    value={form.start_date}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/10"
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    End Date
                  </label>

                  <input
                    type="date"
                    name="end_date"
                    value={form.end_date}
                    onChange={handleChange}
                    min={form.start_date}
                    className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/10"
                    required
                  />
                </div>
              </div>

              <div className="mt-6 flex justify-end gap-3 border-t border-slate-100 pt-5">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-700 disabled:opacity-60"
                >
                  {saving && (
                    <Loader2 size={17} className="animate-spin" />
                  )}
                  {saving ? "Saving..." : "Save Goal"}
                </button>
              </div>
            </form>
          </section>
        )}

        {/* Goal Statistics */}
        <section className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Active Goals</p>
            <h3 className="mt-2 text-3xl font-bold text-blue-600">
              {activeCount}
            </h3>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Completed Goals</p>
            <h3 className="mt-2 text-3xl font-bold text-emerald-600">
              {completedCount}
            </h3>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Cancelled Goals</p>
            <h3 className="mt-2 text-3xl font-bold text-red-600">
              {cancelledCount}
            </h3>
          </div>
        </section>

        {/* Goals List */}
        <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-800">
                Your Goals
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                Manage your wellness targets.
              </p>
            </div>

            <Target size={23} className="text-teal-600" />
          </div>

          {loading ? (
            <div className="flex items-center justify-center gap-2 py-12 text-sm text-slate-500">
              <Loader2 size={20} className="animate-spin" />
              Loading goals...
            </div>
          ) : goals.length === 0 ? (
            <div className="py-12 text-center">
              <Flag size={38} className="mx-auto text-slate-300" />
              <h4 className="mt-4 font-semibold text-slate-700">
                No goals yet
              </h4>
              <p className="mt-2 text-sm text-slate-400">
                Create your first wellness goal to get started.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {goals.map((goal) => {
                const goalId = getGoalId(goal);
                const status = getStatus(goal);

                const normalizedStatus =
                  status.charAt(0).toUpperCase() +
                  status.slice(1).toLowerCase();

                const isActive = normalizedStatus === "Active";
                const busy = actionId === goalId;

                return (
                  <div
                    key={goalId}
                    className="rounded-xl border border-slate-100 p-4 transition hover:border-teal-100 sm:p-5"
                  >
                    <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-3">
                          <h4 className="text-base font-bold text-slate-800">
                            {goal.goal_type || goal.type || "Wellness Goal"}
                          </h4>

                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              statusStyles[normalizedStatus] ||
                              "bg-slate-100 text-slate-600"
                            }`}
                          >
                            {normalizedStatus}
                          </span>
                        </div>

                        <p className="mt-3 text-sm text-slate-500">
                          Target:{" "}
                          <span className="font-semibold text-slate-700">
                            {Number(goal.target_value).toLocaleString()}
                          </span>
                        </p>

                        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-400">
                          <CalendarDays size={14} />
                          <span>{goal.start_date || "No start date"}</span>
                          <span>→</span>
                          <span>{goal.end_date || "No end date"}</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {isActive && (
                          <>
                            <button
                              onClick={() =>
                                handleStatusChange(goalId, "Completed")
                              }
                              disabled={busy}
                              className="flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700 hover:bg-emerald-100 disabled:opacity-50"
                            >
                              <CheckCircle2 size={15} />
                              Mark Completed
                            </button>

                            <button
                              onClick={() =>
                                handleStatusChange(goalId, "Cancelled")
                              }
                              disabled={busy}
                              className="flex items-center gap-1.5 rounded-lg bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-700 hover:bg-amber-100 disabled:opacity-50"
                            >
                              <XCircle size={15} />
                              Cancel
                            </button>
                          </>
                        )}

                        <button
                          onClick={() => handleDelete(goalId)}
                          disabled={busy}
                          className="flex items-center gap-1.5 rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-100 disabled:opacity-50"
                        >
                          <Trash2 size={15} />
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        <footer className="mt-6 border-t border-slate-200 py-5 text-center text-xs text-slate-400">
          © 2026 GenMind Health. Your wellness, our priority.
        </footer>
      </div>
    </div>
  );
}
