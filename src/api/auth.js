import api from "./api";

// Login user
export const loginUser = async (username, password) => {
  try {
    const res = await api.post("/users/login", {
      username,
      password,
    });

    // Store tokens in localStorage
    if (res.data.accessToken) {
      localStorage.setItem("accessToken", res.data.accessToken);
    }
    if (res.data.refreshToken) {
      localStorage.setItem("refreshToken", res.data.refreshToken);
    }
    if (res.data.user) {
      localStorage.setItem("user", JSON.stringify(res.data.user));
    }

    return res.data;
  } catch (error) {
    console.error("Error during login:", error);
    throw error;
  }
};

// Logout user
export const logoutUser = () => {
  localStorage.removeItem("accessToken");
  localStorage.removeItem("refreshToken");
  localStorage.removeItem("user");
};

// Get stored user
export const getStoredUser = () => {
  const userStr = localStorage.getItem("user");
  if (userStr) {
    try {
      return JSON.parse(userStr);
    } catch (error) {
      return null;
    }
  }
  return null;
};

// Get stored access token
export const getAccessToken = () => {
  return localStorage.getItem("accessToken");
};

// Get stored refresh token
export const getRefreshToken = () => {
  return localStorage.getItem("refreshToken");
};
