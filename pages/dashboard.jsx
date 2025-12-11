import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "../lib/api";
export default function Dashboard() {
  const [posts, setPosts] = useState([]);
  useEffect(() => {
    api().get("/instagram/posts").then(r => setPosts(r.data.posts || []));
  }, []);
  return (
    <div>
      <div className="text-xl mb-4">Posts</div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {posts.map(p => (
          <Link key={p.ig_media_id} href={`/automation/${p.ig_media_id}`} className="bg-white rounded shadow">
            <div className="p-2">
              <img src={p.media_url} alt="" className="w-full h-48 object-cover rounded" />
              <div className="mt-2 text-sm">{p.caption}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}