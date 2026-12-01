
import { useState } from "react";
import {
  Moon,
  Droplets,
  Footprints,
  Dumbbell,
  Save,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import {
  addSleep,
  addWater,
  addActivity,
  addExercise,
} from "../services/api";

const getToday = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const createInitialForms = () => ({
  sleep: {
    sleep_date: getToday(),
    sleep_time: "23:00",
    wake_time: "07:00",
    hours_slept: "8",
  },
  water: {
    record_date: getToday(),
    amount_ml: "250",
  },
  activity: {
    activity_date: getToday(),
    activity_type: "Walking",
    steps: "5000",
    duration_minutes: "45",
  },
  exercise: {
    exercise_date: getToday(),
    exercise_type: "Running",
    duration_minutes: "30",
    calories_burned: "250",
  },
});

const tabs = [
  { id: "sleep", label: "Sleep", icon: Moon },
  { id: "water", label: "Water", icon: Droplets },
  { id: "activity", label: "Activity", icon: Footprints },
  { id: "exercise", label: "Exercise", icon: Dumbbell },
];

const inputClass =
  "w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-600/10";

const labelClass = "mb-2 block text-sm font-medium text-slate-700";

export default function TrackWellness() {
  const [activeTab, setActiveTab] = useState("sleep");
  const [forms, setForms] = useState(createInitialForms);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const currentForm = forms[activeTab];

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForms((previous) => ({
      ...previous,
      [activeTab]: {
        ...previous[activeTab],
        [name]: value,
      },
    }));

    setMessage("");
  };

  const handleTabChange = (tab) => {
    if (loading) return;

    setActiveTab(tab);
    setMessage("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Prevent duplicate submissions
    if (loading) return;

    // Validate activity and exercise types
    if (
      (activeTab === "activity" &&
        !currentForm.activity_type.trim()) ||
      (activeTab === "exercise" &&
        !currentForm.exercise_type.trim())
    ) {
      setMessage("Activity and exercise types cannot be empty.");
      setMessageType("error");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const data = { ...currentForm };

      if (activeTab === "sleep") {
        await addSleep({
          ...data,
          hours_slept: Number(data.hours_slept),
        });
      }

      if (activeTab === "water") {
        await addWater({
          ...data,
          amount_ml: Number(data.amount_ml),
        });
      }

      if (activeTab === "activity") {
        await addActivity({
          ...data,
          steps: Number(data.steps),
          duration_minutes: Number(data.duration_minutes),
        });
      }

      if (activeTab === "exercise") {
        await addExercise({
          ...data,
          duration_minutes: Number(data.duration_minutes),
          calories_burned: Number(data.calories_burned),
        });
      }

      setMessage("Your wellness record has been saved successfully!");
      setMessageType("success");

      setForms((previous) => ({
        ...previous,
        [activeTab]: createInitialForms()[activeTab],
      }));
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          error.response?.data?.error ||
          "Something went wrong. Please try again."
      );

      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  const renderField = (label, name, type = "text", options = {}) => (
    <div>
      <label className={labelClass} htmlFor={name}>
        {label}
      </label>

      {options.options ? (
        <select
          id={name}
          name={name}
          value={currentForm[name]}
          onChange={handleChange}
          className={inputClass}
          required
        >
          {options.options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={currentForm[name]}
          onChange={handleChange}
          className={inputClass}
          required
          min={options.min}
          max={options.max}
          step={options.step}
        />
      )}
    </div>
  );

  const renderForm = () => {
    switch (activeTab) {
      case "sleep":
        return (
          <>
            {renderField("Sleep Date", "sleep_date", "date")}
            {renderField("Bedtime", "sleep_time", "time")}
            {renderField("Wake-up Time", "wake_time", "time")}
            {renderField("Hours Slept", "hours_slept", "number", {
              min: 0.1,
              max: 24,
              step: 0.1,
            })}
          </>
        );

      case "water":
        return (
          <>
            {renderField("Record Date", "record_date", "date")}
            {renderField("Water Amount (ml)", "amount_ml", "number", {
              min: 1,
              step: 1,
            })}
          </>
        );

      case "activity":
        return (
          <>
            {renderField("Activity Date", "activity_date", "date")}
            {renderField("Activity Type", "activity_type", "text")}
            {renderField("Steps", "steps", "number", {
              min: 0,
              step: 1,
            })}
            {renderField("Duration (minutes)", "duration_minutes", "number", {
              min: 1,
              step: 1,
            })}
          </>
        );

      case "exercise":
        return (
          <>
            {renderField("Exercise Date", "exercise_date", "date")}
            {renderField("Exercise Type", "exercise_type", "text")}
            {renderField("Duration (minutes)", "duration_minutes", "number", {
              min: 1,
              step: 1,
            })}
            {renderField("Calories Burned", "calories_burned", "number", {
              min: 0,
              step: 1,
            })}
          </>
        );

      default:
        return null;
    }
  };

  const activeTabInfo = tabs.find((tab) => tab.id === activeTab);
  const ActiveIcon = activeTabInfo.icon;

  return (
    <div className="w-full">
      <div className="mx-auto max-w-4xl">
        {/* Page Heading */}
        <div className="mb-8">
          <p className="text-sm font-medium text-teal-600">
            GENMIND WELLNESS
          </p>

          <h2 className="mt-2 text-2xl font-bold text-slate-800 sm:text-3xl">
            Track Your Wellness
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Record your daily health activities and keep track of your progress.
          </p>
        </div>

        {/* Tabs */}
        <div className="mb-6 grid grid-cols-2 gap-2 rounded-2xl border border-slate-100 bg-white p-2 shadow-sm sm:grid-cols-4">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const selected = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                type="button"
                disabled={loading}
                onClick={() => handleTabChange(tab.id)}
                className={`flex items-center justify-center gap-2 rounded-xl px-3 py-3 text-sm font-semibold transition ${
                  selected
                    ? "bg-teal-600 text-white shadow-sm"
                    : "text-slate-500 hover:bg-slate-50 hover:text-teal-700"
                } disabled:cursor-not-allowed disabled:opacity-50`}
              >
                <Icon size={18} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Form Card */}
        <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
              <ActiveIcon size={23} />
            </div>

            <div>
              <h3 className="text-lg font-bold text-slate-800">
                {activeTabInfo.label} Record
              </h3>

              <p className="text-sm text-slate-400">
                Enter your {activeTab} details below
              </p>
            </div>
          </div>

          {message && (
            <div
              role="alert"
              className={`mb-6 flex items-start gap-3 rounded-xl p-4 text-sm ${
                messageType === "success"
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-red-50 text-red-700"
              }`}
            >
              {messageType === "success" ? (
                <CheckCircle2 size={19} className="shrink-0" />
              ) : (
                <AlertCircle size={19} className="shrink-0" />
              )}

              <p>{message}</p>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {renderForm()}
            </div>

            <div className="mt-8 flex justify-end border-t border-slate-100 pt-6">
              <button
                type="submit"
                disabled={loading}
                className="flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Save size={18} />
                {loading ? "Saving..." : "Save Record"}
              </button>
            </div>
          </form>
        </section>

        <p className="mt-6 text-center text-xs text-slate-400">
          © 2026 GenMind Health. Your wellness, our priority.
        </p>
      </div>
    </div>
  );
}
