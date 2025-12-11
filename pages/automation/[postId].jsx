import { useRouter } from "next/router";
import { useState } from "react";
import { api } from "../../lib/api";
export default function AutomationSetup() {
  const router = useRouter();
  const postId = String(router.query.postId || "");
  const [keyword, setKeyword] = useState("");
  const [replyMessage, setReplyMessage] = useState("");
  const [replyType, setReplyType] = useState("comment");
  async function onSubmit(e) {
    e.preventDefault();
    await api().post("/automations", { postId, keyword, replyMessage, replyType });
    router.push("/logs");
  }
  return (
    <form onSubmit={onSubmit} className="bg-white p-6 rounded shadow max-w-md">
      <div className="text-xl mb-4">Automation</div>
      <div className="mb-2 text-sm">Post: {postId}</div>
      <input value={keyword} onChange={e=>setKeyword(e.target.value)} placeholder="Trigger Keyword" className="border p-2 w-full mb-3" />
      <textarea value={replyMessage} onChange={e=>setReplyMessage(e.target.value)} placeholder="Reply Message" className="border p-2 w-full mb-3" />
      <select value={replyType} onChange={e=>setReplyType(e.target.value)} className="border p-2 w-full mb-3">
        <option value="comment">Comment Reply</option>
        <option value="dm">DM Reply</option>
      </select>
      <button className="bg-black text-white px-4 py-2">Save</button>
    </form>
  );
}