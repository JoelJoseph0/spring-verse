import api from "../../../services/apiClient";

/**
 * ✅ Fetch all courses
 */
export const fetchCourses = async (userLevel = 1) => {
  const res = await api.get(`/courses?userLevel=${userLevel}`);
  return res.data;
};

/**
 * ✅ Fetch course by ID
 */
export const fetchCourseById = async (id, userLevel = 1) => {
  const res = await api.get(`/courses/${id}?userLevel=${userLevel}`);
  return res.data;
};

/**
 * ✅ Create new course
 */
export const createCourseService = async (courseData) => {
  const res = await api.post("/courses", courseData);
  return res.data;
};

/**
 * ✅ Update course
 */
export const updateCourseService = async (id, courseData) => {
  const res = await api.patch(`/courses/${id}`, courseData);
  return res.data;
};

/**
 * ✅ Delete course
 */
export const deleteCourseService = async (id) => {
  await api.delete(`/courses/${id}`);
};
