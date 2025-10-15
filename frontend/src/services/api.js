import axios from "axios";

const api = axios.create({
  baseURL: "https://medisafe-backend.onrender.com", // <-- your Render backend URL
});

export default api;
