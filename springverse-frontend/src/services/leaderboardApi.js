import axios from "axios";

const API = "http://localhost:8087/api";

export const getLeaderboard = (userId) =>
  axios.get(`${API}/leaderboard?userId=${userId}`);