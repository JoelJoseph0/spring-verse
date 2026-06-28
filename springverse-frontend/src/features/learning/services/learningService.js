import api from "../../../services/apiClient";

/**
 * ✅ Fetch all sections for a course
 */
export const fetchSections = async (courseId) => {
  const res = await api.get(`/courses/${courseId}/sections`);
  return res.data;
};

/**
 * ✅ Fetch lessons inside a section
 */
export const fetchLessons = async (sectionId) => {
  const res = await api.get(`/sections/${sectionId}/lessons`);
  return res.data;
};

/**
 * ✅ Fetch course progress for a user
 */
export const fetchCourseProgress = async (userId, courseId) => {
  const res = await api.get(
    `/progress/users/${userId}/courses/${courseId}`
  );
  return res.data;
};

/**
 * ✅ Mark lesson completed
 */
export const completeLesson = async (userId, lessonId) => {
  const res = await api.post(
    `/progress/users/${userId}/lessons/${lessonId}/complete`
  );
  return res.data;
};