import { useEffect, useState } from "react";
import { getPosts } from "../api/service";
import CreatePost from "../components/CreatePost";
import Post from "../components/Post";
import Trending from "../components/Trending";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("newest"); // 'newest' | 'top'

  async function load() {
    setError("");
    setLoading(true);
    try {
      const data = await getPosts();
      setPosts(data.reverse());
    } catch (err) {
      console.error(err);
      setError("Could not load posts. Please refresh.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  const filtered = posts.filter(p => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      p.content.toLowerCase().includes(q) ||
      p.username.toLowerCase().includes(q) ||
      (p.display_name || "").toLowerCase().includes(q)
    );
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === "top") return (b.like_count || 0) - (a.like_count || 0);
    return new Date(b.created_at) - new Date(a.created_at);
  });

  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 bg-gray-300 dark:bg-slate-700 p-6 rounded-xl">
      <div className="md:col-span-2">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-700 dark:text-slate-200">Home</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">Latest posts from people you follow</p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 w-full sm:w-auto">
            <div className="relative flex-1">
              <input
                aria-label="Search posts"
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-lg border bg-white dark:bg-slate-600 border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                placeholder="Search tweets, users, hashtags"
              />
              <svg className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z" />
              </svg>
            </div>

            <div className="flex items-center gap-2 justify-end">
              <button
                onClick={() => setSortBy("newest")}
                className={`w-full sm:w-auto px-3 py-2 rounded-md ${sortBy === 'newest' ? 'bg-blue-500 text-white' : 'bg-transparent text-slate-600 dark:text-slate-300'} hover:scale-105`}
                aria-pressed={sortBy === 'newest'}
              >
                Newest
              </button>
              <button
                onClick={() => setSortBy("top")}
                className={`w-full sm:w-auto px-3 py-2 rounded-md ${sortBy === 'top' ? 'bg-blue-500 text-white' : 'bg-transparent text-slate-600 dark:text-slate-300'} hover:scale-105`}
                aria-pressed={sortBy === 'top'}
              >
                Top
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl shadow divide-y divide-slate-300 dark:divide-slate-600 mb-5">
          <CreatePost onCreated={load} />

          {loading && (
            <div className="p-4 space-y-4">
              {[1,2,3].map(i => (
                <div key={i} className="animate-pulse flex gap-3">
                  <div className="h-10 w-10 rounded-full bg-slate-200 dark:bg-slate-500" />
                  <div className="flex-1 space-y-2 py-1">
                    <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-1/3" />
                    <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {!loading && sorted.length === 0 && (
            <div className="p-6 text-center text-slate-500">No posts yet. Be the first to post ✨</div>
          )}

          {!loading && sorted.map(p => (
            <div key={p.id} className="p-4">
              <Post post={p} />
            </div>
          ))}

          {error && <div className="p-3 text-sm text-red-600">{error}</div>}
        </div>
      </div>
      <div className="md:col-span-1 mb-5 md:pl-6">
        <div className="sticky top-20">
          <Trending posts={posts} />

          <div className="mt-4 bg-slate-100 dark:bg-slate-800 p-4 rounded-lg shadow text-sm text-slate-500">
            <div className="font-semibold mb-2 dark:text-white">Suggestions</div>
            <div>No suggestions yet.</div>
          </div>
        </div>
      </div>
    </div>
  );
}