import { useEffect, useState } from "react";
import { api } from "../lib/api";
export default function Logs() {
  const [logs, setLogs] = useState([]);
  useEffect(() => {
    api().get("/logs").then(r => setLogs(r.data.logs || []));
  }, []);
  return (
    <div>
      <div className="text-xl mb-4">Logs</div>
      <div className="bg-white rounded shadow">
        <table className="w-full">
          <thead>
            <tr>
              <th className="text-left p-2">Type</th>
              <th className="text-left p-2">Success</th>
              <th className="text-left p-2">Time</th>
            </tr>
          </thead>
          <tbody>
            {logs.map(l => (
              <tr key={l._id} className="border-t">
                <td className="p-2">{l.type}</td>
                <td className="p-2">{String(l.success)}</td>
                <td className="p-2">{new Date(l.createdAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}