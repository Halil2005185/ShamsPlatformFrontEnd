import api from './api';

export const getCourses = async () => {
  try {
    const res = await api.get('/courses');
    return res.data;
  } catch (error) {
    console.error('Error fetching courses:', error);
    throw error;
  }
};
