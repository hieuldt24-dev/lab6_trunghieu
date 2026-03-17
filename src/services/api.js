import axios from "axios";

const api = axios.create({
  baseURL:
    typeof process.env.REACT_APP_API_URL !== "undefined"
      ? process.env.REACT_APP_API_URL
      : process.env.NODE_ENV === "development"
      ? "http://localhost:3007"
      : ""
});

export default api;