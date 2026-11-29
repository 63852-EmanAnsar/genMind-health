
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Footprints,
  Flame,
  HeartPulse,
  Bell,
  User,
  Droplets,
  Calendar,
  LogOut,
  CheckCircle,
  X,
} from "lucide-react";

import { Line } from "react-chartjs-2";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

import { getDashboard } from "../services/api";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const Dashboard = () => {
  const navigate = useNavigate();

  const [summary, setSummary] = useState({
    total_steps: 0,
    total_calories: 0,
    total_exercise_min: 0,
    total_sleep_hours: 0,
    total_water_ml: 0,
  });

  const [loading, setLoading] = useState(true);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const [challengeJoined, setChallengeJoined] = useState(
    localStorage.getItem("weekendChallengeJoined") === "true"
  );

  const [notificationsRead, setNotificationsRead] = useState(false);

  const today = new Date().toLocaleDateString("en-CA");

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  // Fetch Dashboard Data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getDashboard(today);

        // FIX: api.js already returns response.data
        const dashboardData = res.summary || res;

        setSummary({
          total_steps: Number(dashboardData.total_steps) || 0,
          total_calories: Number(dashboardData.total_calories) || 0,
          total_exercise_min:
            Number(dashboardData.total_exercise_min) || 0,
          total_sleep_hours:
            Number(dashboardData.total_sleep_hours) || 0,
          total_water_ml:
            Number(dashboardData.total_water_ml) || 0,
        });
      } catch (error) {
        const status = error.response?.status;

        const errorMessage =
          error.response?.data?.message ||
          error.response?.data?.error ||
          (status
            ? `Dashboard request failed (${status}).`
            : "Cannot connect to the backend. Please check that the server is running.");

        if (status === 401) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");

          alert("Your session has expired. Please log in again.");

          navigate("/login", { replace: true });
        } else {
          alert(errorMessage);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [navigate, today]);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login", { replace: true });
  };

  // Join / Leave Challenge
  const handleJoinChallenge = () => {
    const nextValue = !challengeJoined;

    setChallengeJoined(nextValue);

    localStorage.setItem(
      "weekendChallengeJoined",
      String(nextValue)
    );
  };

  // Weekly Chart
  const lineChartData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],

    datasets: [
      {
        label: "Steps",
        data: [800, 1300, 900, 1800, 1200, 1700, 1000],
        borderColor: "#2c7a7b",
        backgroundColor: "rgba(44, 122, 123, 0.2)",
        fill: true,
        tension: 0.4,
      },
      {
        label: "Active Minutes",
        data: [500, 900, 600, 1400, 800, 1300, 700],
        borderColor: "#68d391",
        backgroundColor: "rgba(104, 211, 145, 0.2)",
        fill: true,
        tension: 0.4,
      },
    ],
  };

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center text-gray-500">
        Loading dashboard...
      </div>
    );
  }

  return (
    <div className="w-full">

      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-800">
          Hello, {user.name || "User"}!
        </h1>

        <div className="flex items-center space-x-4 text-gray-500">

          {/* Profile */}
          <div className="relative">
            <button
              onClick={() => {
                setShowProfile(!showProfile);
                setShowNotifications(false);
              }}
              className="rounded-full p-2 hover:bg-gray-100"
              aria-label="Profile menu"
              title="Profile"
            >
              <User size={24} />
            </button>

            {showProfile && (
              <div className="absolute right-0 z-50 mt-2 w-56 rounded-xl border bg-white p-4 shadow-lg">
                <p className="font-semibold text-gray-800">
                  {user.name || "User"}
                </p>

                <p className="mb-3 break-all text-sm text-gray-500">
                  {user.email || ""}
                </p>

                <button
                  onClick={handleLogout}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50"
                >
                  <LogOut size={17} />
                  Logout
                </button>
              </div>
            )}
          </div>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => {
                setShowNotifications(!showNotifications);
                setShowProfile(false);
                setNotificationsRead(true);
              }}
              className="relative rounded-full p-2 hover:bg-gray-100"
              aria-label="Notifications"
              title="Notifications"
            >
              <Bell size={24} />

              {!notificationsRead && (
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 z-50 mt-2 w-72 rounded-xl border bg-white p-4 shadow-lg">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="font-semibold text-gray-800">
                    Notifications
                  </h3>

                  <button
                    onClick={() => setShowNotifications(false)}
                    aria-label="Close notifications"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="rounded-lg bg-teal-50 p-3">
                  <p className="text-sm font-medium text-teal-800">
                    Welcome to GenMind!
                  </p>

                  <p className="mt-1 text-xs text-gray-600">
                    Keep tracking your daily wellness activities.
                  </p>
                </div>

                <p className="mt-3 text-center text-xs text-gray-400">
                  No new notifications
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Top Cards */}
      <div className="mb-6 grid grid-cols-1 gap-6 md:grid-cols-3">

        {/* Steps */}
        <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-start justify-between">
            <div>
              <p className="font-medium text-gray-500">
                Daily Steps
              </p>

              <h2 className="mt-2 text-4xl font-bold text-gray-800">
                {summary.total_steps.toLocaleString()}
              </h2>
            </div>

            <div className="rounded-full bg-teal-50 p-3">
              <Footprints className="text-teal-600" />
            </div>
          </div>

          <div className="mt-4 h-2 w-full rounded-full bg-gray-200">
            <div
              className="h-2 rounded-full bg-teal-500"
              style={{
                width: `${Math.min(
                  (summary.total_steps / 10000) * 100,
                  100
                )}%`,
              }}
            />
          </div>

          <p className="mt-2 text-sm text-gray-500">
            Goal: 10,000
          </p>
        </div>

        {/* Calories */}
        <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-start justify-between">
            <div>
              <p className="font-medium text-gray-500">
                Calories Burned
              </p>

              <h2 className="mt-2 text-4xl font-bold text-green-500">
                {summary.total_calories}
                <span className="text-lg text-gray-500">
                  {" "}kcal
                </span>
              </h2>
            </div>

            <div className="rounded-full bg-green-50 p-3">
              <Flame className="text-green-500" />
            </div>
          </div>

          <p className="mt-6 text-sm text-gray-500">
            Exercise: {summary.total_exercise_min} min
          </p>
        </div>

        {/* Sleep */}
        <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-start justify-between">
            <div>
              <p className="font-medium text-gray-500">
                Sleep
              </p>

              <h2 className="mt-2 text-4xl font-bold text-gray-800">
                {summary.total_sleep_hours}
                <span className="text-lg text-gray-500">
                  {" "}hrs
                </span>
              </h2>
            </div>

            <div className="rounded-full bg-indigo-50 p-3">
              <HeartPulse className="text-indigo-600" />
            </div>
          </div>

          <p className="mt-6 text-sm text-gray-500">
            Recommended: 7-8 hours
          </p>
        </div>
      </div>

      {/* Charts */}
      <div className="mb-6 grid grid-cols-1 gap-6 md:grid-cols-3">

        {/* Activity Chart */}
        <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm md:col-span-2">
          <h3 className="mb-4 text-lg font-bold text-gray-800">
            Activity Overview (Weekly)
          </h3>

          <Line
            data={lineChartData}
            options={{
              responsive: true,
              plugins: {
                legend: {
                  position: "top",
                },
              },
            }}
          />
        </div>

        {/* Water Intake */}
        <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-lg font-bold text-gray-800">
            Water Intake
          </h3>

          <div className="flex h-48 flex-col items-center justify-center">
            <h2 className="text-5xl font-bold text-teal-600">
              {summary.total_water_ml}
            </h2>

            <p className="mt-2 text-gray-500">
              ml / 2000 ml
            </p>

            <div className="mt-4 h-3 w-full rounded-full bg-gray-200">
              <div
                className="h-3 rounded-full bg-blue-400"
                style={{
                  width: `${Math.min(
                    (summary.total_water_ml / 2000) * 100,
                    100
                  )}%`,
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

        {/* Hydration Goal */}
        <div className="flex items-center justify-between rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
          <div>
            <h3 className="text-lg font-bold text-gray-800">
              Hydration Goal
            </h3>

            <div className="mt-4 flex items-center space-x-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border-4 border-teal-500 text-lg font-bold">
                {Math.min(
                  Math.round(summary.total_water_ml / 250),
                  8
                )}/8
              </div>

              <p className="text-gray-500">
                Glasses
              </p>
            </div>
          </div>

          <Droplets size={40} className="text-blue-300" />
        </div>

        {/* Upcoming Challenge */}
        <div className="flex flex-col justify-between rounded-xl border border-gray-100 bg-teal-900 p-6 text-white shadow-sm">
          <div>
            <h3 className="mb-2 text-lg font-bold">
              Upcoming Challenge
            </h3>

            <div className="mt-2 flex w-fit items-center space-x-2 rounded-full bg-white/10 px-3 py-1">
              <Calendar size={16} />
              <span>Weekend Walk</span>
            </div>

            <label className="mt-4 flex cursor-pointer items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={challengeJoined}
                onChange={handleJoinChallenge}
                className="h-4 w-4 cursor-pointer accent-teal-500"
              />

              {challengeJoined
                ? "Challenge joined"
                : "Join this challenge"}

              {challengeJoined && (
                <CheckCircle size={17} />
              )}
            </label>
          </div>

          <button
            onClick={handleJoinChallenge}
            className="mt-6 rounded-lg bg-teal-600 py-2 font-medium text-white transition hover:bg-teal-500"
          >
            {challengeJoined
              ? "Leave Challenge"
              : "Join Challenge"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
