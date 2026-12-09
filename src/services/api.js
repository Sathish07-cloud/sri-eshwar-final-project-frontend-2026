import API from "../api/axiosInstance";

// AUTH APIs

export const loginUser = async (userData) => {
  const response = await API.post("/auth/login", userData);
  return response.data;
};

export const logoutUser = async () => {
  const response = await API.post("/auth/logout");
  return response.data;
};

// TASK APIs

export const createTask = async (taskData) => {
  const response = await API.post("/task/createTask", taskData);
  return response.data;
};

export const getAllTasks = async () => {
  const response = await API.get("/task/getAllTasks");
  return response.data;
};

export const deleteTask = async (id) => {
  const response = await API.delete("/task/deleteTask", {
    data: { id },
  });
  return response.data;
};

export const getAllTaskStats = async () => {
  const response = await API.get("/task/getAllTaskStats");
  return response.data;
};

export const getRecentTasks = async () => {
  const response = await API.get("/task/getRecentTasks");
  return response.data;
};

export const filterTasksByStatus = async (status) => {
  const response = await API.get(`/task/status/${status}`);
  return response.data;
};

export const tasksByPriority = async (priority) => {
  const response = await API.get("/task/tasksByPriority", {
    params: priority ? { priority } : {},
  });
  return response.data;
};

// USER APIs

export const createUser = async (userData) => {
  const response = await API.post("/user/createUser", userData);
  return response.data;
};

export const getAllUsers = async () => {
  const response = await API.get("/user/getAllUsers");
  return response.data;
};

export const blockUser = async (id) => {
  const response = await API.post("/user/blockUser", { id });
  return response.data;
};

export const deleteUser = async (id) => {
  const response = await API.delete("/user/deleteUser", {
    data: { id },
  });
  return response.data;
};
export const updateProfile = async (profileData) => {
  const response = await API.put("/user/updateProfile", profileData);

  return response.data;
};
