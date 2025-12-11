import axios from "axios";
const base = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:4000";
export function api() {
  const t = typeof window !== "undefined" ? localStorage.getItem("token") : "";
  return axios.create({ baseURL: base, headers: t ? { Authorization: `Bearer ${t}` } : {} });
}