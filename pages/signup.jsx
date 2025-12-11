import { useRouter } from "next/router";
import { useState } from "react";
import { api } from "../lib/api";
export default function Signup() {
  const router = useRouter();
  const [error, setError] = useState("");
  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    const f = new FormData(e.currentTarget);
    const email = String(f.get("email")).trim();
    const password = String(f.get("password")).trim();
    if (!email || !password) {
      setError("Please enter email and password");
      return;
    }
    try {
      const r = await api().post("/signup", { email, password });
      localStorage.setItem("token", r.data.token);
      router.push("/connect-instagram");
    } catch (err) {
      const msg = err?.response?.data?.error || "Signup failed";
      setError(msg);
    }
  }
  return (
    <form onSubmit={onSubmit} className="bg-white p-6 rounded shadow max-w-md">
      <div className="text-xl mb-4">Signup</div>
      {error && <div className="mb-3 text-red-600 text-sm">{error}</div>}
      <input name="email" type="email" placeholder="email" className="border p-2 w-full mb-3" />
      <input name="password" type="password" placeholder="password" className="border p-2 w-full mb-3" />
      <button className="bg-black text-white px-4 py-2">Create Account</button>
    </form>
  );
}
