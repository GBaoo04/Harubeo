import axios from "axios";

// Cấu hình axios để gọi đến server backend
const API = axios.create({
  baseURL: "http://localhost:5000/api", // ⚠️ Nếu cần dùng IP LAN thì thay bằng: http://192.168.x.x:5000/api
});

export default API;
