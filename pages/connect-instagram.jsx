import { useEffect, useState } from "react";
export default function ConnectInstagram() {
  const [status, setStatus] = useState("");
  useEffect(() => {
    const u = new URL(window.location.href);
    const s = u.searchParams.get("status") || "";
    setStatus(s);
  }, []);
  function startConnect() {
    const base = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:4000";
    window.location.href = `${base}/connect/meta/start`;
  }
  return (
    <div className="bg-white p-6 rounded shadow max-w-md">
      <div className="text-xl mb-4">Connect Instagram Business</div>
      <button onClick={startConnect} className="bg-blue-600 text-white px-4 py-2">Connect via Meta OAuth</button>
      {status === "success" && <div className="mt-4 text-green-700">Connected</div>}
    </div>
  );
}