import Link from "next/link";
import { useEffect, useState } from "react";
export default function Layout({ children }) {
  const [token, setToken] = useState("");
  useEffect(() => {
    const t = localStorage.getItem("token") || "";
    setToken(t);
  }, []);
  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow">
        <div className="max-w-5xl mx-auto px-4 py-3 flex gap-4">
          <Link href="/">Login</Link>
          <Link href="/connect-instagram">Connect Instagram</Link>
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/logs">Logs</Link>
          <div className="ml-auto text-sm">{token ? "Signed In" : "Signed Out"}</div>
        </div>
      </nav>
      <main className="max-w-5xl mx-auto p-4">{children}</main>
    </div>
  );
}