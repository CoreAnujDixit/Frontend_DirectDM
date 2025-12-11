import { useEffect } from "react";
import { useRouter } from "next/router";
import { api } from "../lib/api";
export default function Login() {
  const router = useRouter();
  useEffect(() => {
    const t = router.query.token;
    if (t) {
      localStorage.setItem("token", String(t));
      router.replace("/connect-instagram");
    }
  }, [router.query]);
  async function onSubmit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const email = String(f.get("email"));
    const password = String(f.get("password"));
    const r = await api().post("/login", { email, password });
    localStorage.setItem("token", r.data.token);
    router.push("/connect-instagram");
  }
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <form onSubmit={onSubmit} className="bg-white p-6 rounded shadow">
        <div className="text-xl mb-4">Email Login</div>
        <input name="email" type="email" placeholder="email" className="border p-2 w-full mb-3" />
        <input name="password" type="password" placeholder="password" className="border p-2 w-full mb-3" />
        <button className="bg-black text-white px-4 py-2">Login</button>
        <div className="mt-3 text-sm">or <a href="/signup" className="underline">Signup</a></div>
      </form>
      <div className="bg-white p-6 rounded shadow">
        <div className="text-xl mb-4">OAuth Login</div>
        <a className="block bg-red-500 text-white px-4 py-2 mb-3 text-center" href={`${process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:4000"}/google/start`}>Login with Google</a>
        <a className="block bg-pink-500 text-white px-4 py-2 text-center" href={`${process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:4000"}/instagram/start`}>Login with Instagram</a>
      </div>
    </div>
  );
}