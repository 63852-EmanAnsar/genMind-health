
import axios from "axios";

// Axios instance
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Automatically attach JWT token to every request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// ==========================================
// AUTHENTICATION APIs
// ==========================================

export const registerUser = async (userData) => {
  const response = await api.post("/auth/register", userData);
  return response.data;
};

export const loginUser = async (credentials) => {
  const response = await api.post("/auth/login", credentials);
  return response.data;
};

// ==========================================
// DASHBOARD APIs
// ==========================================

export const getDashboard = async (date) => {
  const response = await api.get("/dashboard", {
    params: { date },
  });

  return response.data;
};

// ==========================================
// WELLNESS TRACKING APIs
// ==========================================

// Sleep
export const addSleep = async (sleepData) => {
  const response = await api.post("/wellness/sleep", sleepData);
  return response.data;
};

export const getSleepRecords = async (params = {}) => {
  const response = await api.get("/wellness/sleep", { params });
  return response.data;
};

// Water
export const addWater = async (waterData) => {
  const response = await api.post("/wellness/water", waterData);
  return response.data;
};

export const getWaterRecords = async (params = {}) => {
  const response = await api.get("/wellness/water", { params });
  return response.data;
};

// Activity
export const addActivity = async (activityData) => {
  const response = await api.post("/wellness/activity", activityData);
  return response.data;
};

export const getActivityRecords = async (params = {}) => {
  const response = await api.get("/wellness/activity", { params });
  return response.data;
};

// Exercise
export const addExercise = async (exerciseData) => {
  const response = await api.post("/wellness/exercise", exerciseData);
  return response.data;
};

export const getExerciseRecords = async (params = {}) => {
  const response = await api.get("/wellness/exercise", { params });
  return response.data;
};

// ==========================================
// GOALS APIs
// ==========================================

export const createGoal = async (goalData) => {
  const response = await api.post("/goals", goalData);
  return response.data;
};

export const getGoals = async () => {
  const response = await api.get("/goals");
  return response.data;
};

export const updateGoalStatus = async (goalId, status) => {
  const response = await api.put(`/goals/${goalId}/status`, {
    status,
  });

  return response.data;
};

export const deleteGoal = async (goalId) => {
  const response = await api.delete(`/goals/${goalId}`);
  return response.data;
};

// ==========================================
// AI SUMMARY APIs
// ==========================================

export const generateAISummary = async (date) => {
  const response = await api.post("/ai/generate", null, {
    params: { date },
  });

  return response.data;
};

export const getAISummary = async (date) => {
  const response = await api.get("/ai/summary", {
    params: { date },
  });

  return response.data;
};

export const getAllAISummaries = async () => {
  const response = await api.get("/ai/summaries");
  return response.data;
};

// Export Axios instance
export default api;
