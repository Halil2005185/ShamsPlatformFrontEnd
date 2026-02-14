import api from "./api";
import { getAccessToken } from "./auth";

export const getCourses = async () => {
  try {
    const res = await api.get("/courses");
    return res.data;
  } catch (error) {
    console.error("Error fetching courses:", error);
    throw error;
  }
};

export const getCourseById = async (id) => {
  try {
    const res = await api.get(`/courses/${id}`);
    return res.data;
  } catch (error) {
    console.error("Error fetching course by id:", error);
    throw error;
  }
};

export const getUserCourses = async (userId) => {
  try {
    const endpoint = `/users/${userId}`;
    console.log("Fetching user courses from:", endpoint);

    // Make sure you're sending the token in headers
    const res = await api.get(endpoint, {
      headers: {
        Authorization: `Bearer ${getAccessToken()}`, // Add this!
      },
    });

    return res.data.courses || [];
  } catch (error) {
    console.error("Error fetching user courses:", error);
    console.error("Error response:", error.response?.data);
    throw error;
  }
};
