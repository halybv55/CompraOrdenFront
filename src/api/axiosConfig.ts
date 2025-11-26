import axios from "axios";

const api = axios.create({
  baseURL: "https://considerate-presence-production.up.railway.app/swagger/index.html", 
});

export default api;
