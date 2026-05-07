import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3002/api", // 🔥 IMPORTANT
});

export default API;