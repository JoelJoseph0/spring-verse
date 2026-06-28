import axios from "axios";

const API = "http://localhost:8087/api";

export const getAchievements = (userId) =>
  axios.get(`${API}/achievements/${userId}`);

export const checkAchievements = (userId) =>
  axios.post(`${API}/achievements/check/${userId}`);