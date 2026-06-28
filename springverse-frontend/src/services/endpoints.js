export const ENDPOINTS = {

  // ✅ USER
  USER: {
    REGISTER: "/users/register",
    GET_BY_ID: (id) => `/users/${id}`,
    GET_BY_USERNAME: (username) => `/users/by-username/${username}`,
    ADD_XP: (id) => `/users/${id}/xp`,
    STREAK: (id) => `/users/${id}/streak`,
  },

  // ✅ COURSES
  COURSES: {
    GET_ALL: "/courses",
    GET_BY_ID: (id) => `/courses/${id}`,
    CREATE: "/courses",
    UPDATE: (id) => `/courses/${id}`,
    DELETE: (id) => `/courses/${id}`,
  },

  // ✅ SECTIONS
  SECTIONS: {
    GET_BY_COURSE: (courseId) => `/courses/${courseId}/sections`,
  },

  // ✅ LESSONS
  LESSONS: {
    GET_BY_SECTION: (sectionId) =>
      `/sections/${sectionId}/lessons`,
  },

  // ✅ PROGRESS
  PROGRESS: {
    COMPLETE_LESSON: (userId, lessonId) =>
      `/progress/users/${userId}/lessons/${lessonId}/complete`,

    COURSE_PROGRESS: (userId, courseId) =>
      `/progress/users/${userId}/courses/${courseId}`,
  },

  // ✅ ROADMAP
  ROADMAP: {
    GET: "/roadmap",
  },

  // ✅ AI
  AI: {
    CHAT: "/ai",
  },

};