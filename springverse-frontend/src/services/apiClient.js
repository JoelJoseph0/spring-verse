import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8087/api",
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", error?.response || error.message);
    return Promise.reject(error);
  }
);

/* =========================
   USER API
========================= */

export const registerOrGetUser = async (data) => {
  const res = await api.post("/users/register", data);
  return res.data;
};

export const getUserById = async (id) => {
  const res = await api.get(`/users/${id}`);
  return res.data;
};

export const getUserByUsername = async (username) => {
  const res = await api.get(`/users/by-username/${username}`);
  return res.data;
};

export const addXp = async (userId, amount) => {
  const res = await api.post(`/users/${userId}/xp`, null, {
    params: { amount },
  });
  return res.data;
};

export const incrementStreak = async (userId) => {
  const res = await api.post(`/users/${userId}/streak`);
  return res.data;
};

export const handleDailyLogin = async (userId) => {
  const res = await api.post(`/users/${userId}/daily-login`);
  return res.data;
};

export const updateUser = async (id, data) => {
  const res = await api.put(`/users/${id}`, data);
  return res.data;
};

export const deleteUser = async (id) => {
  const res = await api.delete(`/users/${id}`);
  return res.data;
};

/* =========================
   COURSE API
========================= */

export const getAllCourses = async (userLevel = 1) => {
  const res = await api.get("/courses", {
    params: { userLevel },
  });
  return res.data;
};

export const getCourseById = async (id, userLevel = 1) => {
  const res = await api.get(`/courses/${id}`, {
    params: { userLevel },
  });
  return res.data;
};

export const createCourse = async (course) => {
  const res = await api.post("/courses", course);
  return res.data;
};

export const updateCourse = async (id, course) => {
  const res = await api.patch(`/courses/${id}`, course);
  return res.data;
};

export const deleteCourse = async (id) => {
  const res = await api.delete(`/courses/${id}`);
  return res.data;
};

/* =========================
   SECTION API
========================= */

export const getSections = async (courseId) => {
  const res = await api.get(`/courses/${courseId}/sections`);
  return res.data;
};

export const createSection = async (courseId, data) => {
  const res = await api.post(`/courses/${courseId}/sections`, data);
  return res.data;
};

export const updateSection = async (courseId, sectionId, data) => {
  const res = await api.patch(
    `/courses/${courseId}/sections/${sectionId}`,
    data
  );
  return res.data;
};

export const deleteSection = async (courseId, sectionId) => {
  const res = await api.delete(`/courses/${courseId}/sections/${sectionId}`);
  return res.data;
};

/* =========================
   LESSON API
========================= */

export const getLessons = async (sectionId) => {
  const res = await api.get(`/sections/${sectionId}/lessons`);
  return res.data;
};

export const getLessonById = async (sectionId, lessonId) => {
  const res = await api.get(`/sections/${sectionId}/lessons/${lessonId}`);
  return res.data;
};

export const createLesson = async (sectionId, data) => {
  const res = await api.post(`/sections/${sectionId}/lessons`, data);
  return res.data;
};

export const updateLesson = async (sectionId, lessonId, data) => {
  const res = await api.patch(
    `/sections/${sectionId}/lessons/${lessonId}`,
    data
  );
  return res.data;
};

export const deleteLesson = async (sectionId, lessonId) => {
  const res = await api.delete(`/sections/${sectionId}/lessons/${lessonId}`);
  return res.data;
};

/* =========================
   QUIZ API
========================= */

export const getQuizzes = async (lessonId) => {
  const res = await api.get(`/lessons/${lessonId}/quizzes`);
  return res.data;
};

export const createQuiz = async (lessonId, data) => {
  const res = await api.post(`/lessons/${lessonId}/quizzes`, data);
  return res.data;
};

export const checkAnswer = async (lessonId, data) => {
  const res = await api.post(`/lessons/${lessonId}/quizzes/answer`, data);
  return res.data;
};

/* =========================
   PROGRESS API
========================= */

export const completeLesson = async (userId, lessonId) => {
  const res = await api.post(
    `/progress/users/${userId}/lessons/${lessonId}/complete`
  );
  return res.data;
};

export const getCourseProgress = async (userId, courseId) => {
  const res = await api.get(`/progress/users/${userId}/courses/${courseId}`);
  return res.data;
};

export const getCompletedLessons = async (userId) => {
  const res = await api.get(`/progress/users/${userId}/completed-lessons`);
  return res.data;
};

/* =========================
   ROADMAP API
========================= */

export const getRoadmap = async (userId) => {
  const res = await api.get("/roadmap", {
    params: userId ? { userId } : {},
  });

  return res.data;
};

/* =========================
   AI API
========================= */

export const askAI = async (message) => {
  const res = await api.get("/ai", {
    params: { message },
  });

  return res.data;
};

export const askAIChat = async (message) => {
  const res = await api.post("/ai/chat", {
    message,
  });

  return res.data;
};

export default api;


/* =========================
   ACHIEVEMENT API
========================= */

export const getUserAchievements = async (userId) => {
  const res = await api.get(`/achievements/${userId}`);
  return res.data;
};

export const checkAndUnlockAchievements = async (userId) => {
  const res = await api.post(`/achievements/check/${userId}`);
  return res.data;
};

/* =========================
   DAILY QUEST API
========================= */

export const getDailyQuests = async (userId) => {
  const res = await api.get(`/quests/daily/${userId}`);
  return res.data;
};

export const recordAiQuestion = async (userId) => {
  const res = await api.post(`/quests/daily/${userId}/ai-question`);
  return res.data;
};

export const recordSpeedChallenge = async (userId) => {
  const res = await api.post(`/quests/daily/${userId}/speed-challenge`);
  return res.data;
};

/* =========================
   LEADERBOARD API
========================= */

export const getLeaderboard = async (userId, limit = 10) => {
  const res = await api.get(`/leaderboard`, {
    params: { userId, limit },
  });
  return res.data;
};


/* =========================
   CODING CHALLENGE API
========================= */

export const getChallengesByLesson = async (lessonId) => {
  const res = await api.get(`/challenges/lesson/${lessonId}`);
  return res.data;
};

export const getChallengeById = async (id) => {
  const res = await api.get(`/challenges/${id}`);
  return res.data;
};

export const submitChallenge = async (challengeId, userId, code, language) => {
  const res = await api.post(`/challenges/submit`, {
    challengeId,
    userId,
    code,
    language,
  });
  return res.data;
};
