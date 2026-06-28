import axios from "axios";

const API = "http://localhost:8087/api";

export const getCourseProgress = (userId, courseId) =>
  axios.get(
    `${API}/progress/users/${userId}/courses/${courseId}`
  );

export const completeLesson = (userId, lessonId) =>
  axios.post(
    `${API}/progress/users/${userId}/lessons/${lessonId}/complete`
  );

export const getCompletedLessons = (userId) =>
  axios.get(
    `${API}/progress/users/${userId}/completed-lessons`
  );