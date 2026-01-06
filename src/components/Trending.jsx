import { useEffect, useState } from 'react';

export default function Trending({ posts = [] }) {
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    // Auto-expand on narrow screens so mobile users see trends by default
    if (typeof window !== 'undefined' && window.innerWidth < 640) {
      setExpanded(true);
    }
  }, []);
  const hashtags = {};

  posts.forEach(post => {
    const found = post.content.match(/#\w+/g);
    if (found) found.forEach(tag => hashtags[tag] = (hashtags[tag] || 0) + 1);
  });

  // Curated popular hashtags to show when there are few/no detected trends (with descriptions)
  const curated = [
    ['#react', 120, 'Discussions about React and its ecosystem'],
    ['#javascript', 95, 'News, tips, and tricks for JavaScript'],
    ['#webdev', 78, 'Frontend and backend web development'],
    ['#tailwind', 60, 'Utility-first CSS & UI design'],
    ['#css', 45, 'Styling techniques and inspiration']
  ];

  // Merge computed hashtags and curated ones into a map of {count, description}
  const combinedMap = new Map();
  curated.forEach(([tag, count, description]) => combinedMap.set(tag, { count: Math.max(count, hashtags[tag] || 0), description }));
  Object.entries(hashtags).forEach(([tag, count]) => {
    if (combinedMap.has(tag)) {
      const curr = combinedMap.get(tag);
      combinedMap.set(tag, { ...curr, count: Math.max(curr.count, count) });
    } else {
      combinedMap.set(tag, { count, description: `Recent posts about ${tag.replace('#', '')}` });
    }
  });

  const sorted = Array.from(combinedMap.entries()).sort((a, b) => b[1].count - a[1].count).slice(0, 5);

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

  return (
    <aside className="bg-slate-100 dark:bg-slate-800 p-4 rounded-lg shadow h-fit" aria-labelledby="trending-heading">
      <div className="flex items-center justify-between mb-3">
        <h2 id="trending-heading" className="font-bold text-lg dark:text-white">🔥 Trending</h2>
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400 hidden sm:inline">Top {sorted.length}</span>
          <button onClick={() => setExpanded(!expanded)} className="sm:hidden text-sm text-slate-500 px-2 py-1 rounded-md bg-slate-50 dark:bg-slate-700">{expanded ? 'Hide' : 'Show'}</button>
        </div>
      </div>

      {sorted.length === 0 && <p className="text-gray-500 dark:text-gray-300">No trends yet</p>}

      <div className={`space-y-3 ${!expanded ? 'hidden sm:block' : ''}`}>
        {sorted.map(([tag, info]) => {
          const postsForTag = posts
            .filter(p => p.content.includes(tag))
            .sort((a,b) => (b.like_count || 0) - (a.like_count || 0))
            .slice(0,3);

          return (
            <div key={tag} className="py-2 border-b last:border-b-0 border-slate-100 dark:border-slate-700">
              <div className="flex items-center justify-between">
                <div className="flex items-start gap-2">
                  <div className="text-blue-500 font-semibold">{tag}</div>
                  <div className="flex flex-col">
                    <div className="text-xs text-slate-400">{info.count} mention{info.count>1?"s":""}</div>
                  </div>
                </div>
                <a href="#" className="text-xs text-blue-500 hover:underline">View</a>
              </div>

              <div className="mt-2 space-y-2">
                {postsForTag.length === 0 && (
                  <div className="text-sm text-slate-500 dark:text-slate-300">{info.description}</div>
                )}

                {postsForTag.map(p => (
                  <div key={p.id} className="flex items-start gap-3">
                    <div className="flex-shrink-0">
                      <div className="h-8 w-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs font-semibold">{p.display_name ? p.display_name.split(' ').map(n=>n[0]).slice(0,2).join('') : p.username[0]}</div>
                    </div>

                    <div className="flex-1">
                      <div className="text-xs text-slate-500">{p.display_name} · {timeAgo(p.created_at)}</div>
                      <div className="text-sm text-slate-700 dark:text-slate-200">{p.content.length > 100 ? p.content.slice(0,100) + '…' : p.content}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-3 text-center">
        <a href="#" className="text-sm text-slate-500 hover:text-slate-700 dark:text-slate-400">See more trends</a>
      </div>
    </aside>
  );
}
