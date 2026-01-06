import { useState } from "react";
import { createPost } from "../api/service";

export default function CreatePost({ onCreated }) {
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [justPosted, setJustPosted] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    if (!content.trim()) return;

    setError("");
    setLoading(true);

    try {
      await createPost({
        username: "guest",
        display_name: "Guest User",
        content,
        like_count: 0,
        created_at: new Date().toISOString()
      });

      setContent("");
      setJustPosted(true);
      setTimeout(() => setJustPosted(false), 2000);
      onCreated();
    } catch (err) {
      console.error(err);
      setError("Failed to post. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-gray-100 p-4 rounded-xl shadow dark:bg-slate-800" role="region" aria-label="Create a post">
      <div className="flex gap-3">
        <div className="flex-shrink-0">
          <div className="h-10 w-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">G</div>
        </div>

        <div className="flex-1">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="text-sm font-semibold dark:text-slate-100">Guest User</div>
              <div className="text-xs font-serif text-slate-500 dark:text-slate-400">@guest</div>
            </div>
            <div className="hidden sm:block text-xs text-slate-400">{content.length}/280</div>
          </div>

          <textarea
            aria-label="What's happening?"
            className="bg-white w-full border p-3 rounded resize-none min-h-[80px] max-h-48 focus:outline-none focus:ring-2 focus:ring-blue-400 dark:bg-slate-600 dark:border-slate-600 dark:text-slate-100"
            placeholder="What's on your mind?"
            value={content}
            onChange={e => setContent(e.target.value)}
            maxLength={280}
          />

          <div className="flex items-center justify-between mt-3">
            <div className="flex items-center gap-3 justify-end w-full">
              <div className={`text-sm ${content.length > 240 ? 'text-red-500' : content.length > 200 ? 'text-yellow-500' : 'text-slate-500'}`}>{content.length}/280</div>

              <button
                disabled={loading || !content.trim()}
                className="bg-blue-600 hover:bg-blue-600 focus:ring-2 focus:ring-offset-1 focus:ring-blue-400 text-white px-4 py-2 rounded-lg flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed transition hover:scale-105"
              >
                {loading ? (
                  <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
                  </svg>
                ) : null}

                {loading ? 'Posting...' : 'Post'}
              </button>
            </div>
          </div>

          <div aria-live="polite" className="sr-only">{loading ? 'Posting' : justPosted ? 'Posted' : ''}</div>

          {justPosted && <div className="mt-2 text-sm text-green-600">Posted ✅</div>}
          {error && <div className="mt-2 text-sm text-red-600">{error}</div>}
        </div>
      </div>
    </form>
  );
}