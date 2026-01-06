import { useState } from "react";
import { toggleLike } from "../api/service";

export default function Post({ post }) {
  const [likeCount, setLikeCount] = useState(post.like_count || 0);
  const [isLiking, setIsLiking] = useState(false);
  const [error, setError] = useState("");

  function timeAgo(iso) {
    const seconds = Math.floor((Date.now() - new Date(iso)) / 1000);
    if (seconds < 60) return `${seconds}s`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h`;
    const days = Math.floor(hours / 24);
    return `${days}d`;
  }

  async function handleLike() {
    if (isLiking) return;
    setError("");
    setIsLiking(true);
    setLikeCount((c) => c + 1);

    try {
      await toggleLike(post);
    } catch (err) {
      setLikeCount((c) => c - 1);
      setError("Could not like. Please try again.");
      console.error(err);
    } finally {
      setIsLiking(false);
    }
  }

  return (
    <article className="bg-slate-200 p-3 rounded-lg shadow my-3 hover:shadow-md transition dark:bg-slate-700 max-w-full">
      <div className="flex gap-3">
        <div className="flex-shrink-0">
          <div className="h-10 w-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold">{post.display_name ? post.display_name.split(' ').map(n=>n[0]).slice(0,2).join('') : post.username[0]}</div>
        </div>

        <div className="flex-1">
          <header className="flex items-start justify-between">
            <div>
              <div className="font-semibold text-slate-900 dark:text-slate-100 mb-1">{post.display_name} 
                <span className="text-xs font-serif ml-4 text-slate-500 dark:text-gray-300">@{post.username}</span>
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-400">{timeAgo(post.created_at)} · <span className="sr-only">Posted on </span>{new Date(post.created_at).toLocaleString()}</div>
            </div>
          </header>

          <p className="mt-2 p-4 text-gray-800 bg-white rounded-xl whitespace-pre-wrap break-words font-mono">{post.content}</p>

          <div className="mt-3 flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
            <button className="hover:bg-slate-100 dark:hover:bg-slate-700 px-3 py-2 rounded-md flex items-center gap-2 touch-manipulation" aria-label="Reply">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M10 19l-7-7 7-7" />
                <path d="M3 12h11a4 4 0 014 4v1" />
              </svg>
              <span>Reply</span>
            </button>

            <button
              onClick={handleLike}
              disabled={isLiking}
              aria-pressed={isLiking}
              className={`px-3 py-2 rounded-md flex items-center gap-2 ${isLiking ? 'bg-red-50 text-red-600 dark:bg-red-900/30' : 'hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/30'} disabled:opacity-60 disabled:cursor-not-allowed`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 ${isLiking ? 'scale-110' : ''}`} viewBox="0 0 20 20" fill={isLiking ? 'currentColor' : 'none'}>
                <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 18.343 3.172 11.01a4 4 0 010-5.656z" clipRule="evenodd" />
              </svg>
              <span>{likeCount}</span>
            </button>

            <button className="hover:bg-slate-100 dark:hover:bg-slate-700 px-3 py-2 rounded-md flex items-center gap-2 touch-manipulation" aria-label="Share">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <circle cx="18" cy="5" r="3" />
                <circle cx="6" cy="12" r="3" />
                <circle cx="18" cy="19" r="3" />
                <path d="M8.59 13.51l6.83 3.98" />
                <path d="M15.41 6.51l-6.83 3.98" />
              </svg>
              <span>Share</span>
            </button>
          </div>

          {error && <div className="mt-2 text-sm text-red-600" role="status">{error}</div>}
        </div>
      </div>
    </article>
  );
}