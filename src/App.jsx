import { useEffect, useState } from "react";
import { NavLink, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import { useTheme } from "./ThemeContext";

function OverflowInspector() {
  const [offenders, setOffenders] = useState([]);
  const scan = () => {
    const arr = [];
    const w = window.innerWidth;
    document.querySelectorAll('*').forEach(el => {
      if (!(el instanceof HTMLElement)) return;
      const rect = el.getBoundingClientRect();
      if (rect.width > w + 0.5) {
        arr.push({
          tag: el.tagName.toLowerCase(),
          className: el.className ? el.className.toString().slice(0,120) : '',
          width: Math.round(rect.width),
          html: el.outerHTML ? el.outerHTML.slice(0,200) : ''
        });
      }
    });
    setOffenders(arr.slice(0, 30));
  };

  useEffect(() => {
    scan();
    window.addEventListener('resize', scan);
    return () => window.removeEventListener('resize', scan);
  }, []);

  if (offenders.length === 0) return null;

  return (
    <div className="fixed right-3 bottom-3 z-50 w-80 max-h-80 overflow-auto bg-white dark:bg-slate-800 border rounded shadow p-3 text-xs">
      <div className="flex items-center justify-between mb-2">
        <strong>Overflow inspector</strong>
        <button onClick={scan} className="text-blue-500">Rescan</button>
      </div>
      <div className="space-y-2">
        {offenders.map((o, i) => (
          <div key={i} className="border p-2 rounded bg-slate-50 dark:bg-slate-700">
            <div className="font-mono text-[11px]">{o.tag} <span className="text-slate-400">{o.className}</span></div>
            <div className="text-[11px]">width: {o.width}px</div>
            <div className="text-[10px] truncate">{o.html}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [showMobileSearch, setShowMobileSearch] = useState(false);

  return (
    <div className="min-h-screen transition-colors dark:text-white dark:bg-slate-900 bg-slate-100 overflow-x-hidden">
      <header className="sticky top-0 z-40 backdrop-blur bg-slate-200 dark:bg-slate-800 border-b border-slate-300 dark:border-slate-800 p-1 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4 justify-between">
          <div className="flex items-center gap-3">
            <NavLink to="/" className="flex items-center gap-2 hover:scale-105">
              <div className="h-9 w-9 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold">T</div>
              <div className="hidden sm:block ml-1">
                <div className="font-bold text-xl">Tweetly</div>
                <div className="text-xs text-slate-500 dark:text-slate-300">Share quick thoughts</div>
              </div>
            </NavLink>
          </div>

          <div className="flex items-center gap-3">
            <button onClick={() => setShowMobileSearch(true)} className="sm:hidden p-2 rounded-md text-slate-600 dark:text-slate-300" aria-label="Open search">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z" />
              </svg>
            </button>

            <button onClick={toggleTheme} aria-label="Toggle theme" className="h-9 w-9 rounded-full bg-slate-400 dark:bg-slate-700 flex items-center justify-center hover:scale-105">
              {theme === "dark" ? '🌞' : '🌙'}
            </button>

            <NavLink to="/profile" className="h-9 w-9 rounded-full bg-blue-500 text-white flex items-center justify-center font-semibold hover:scale-105">G</NavLink>
          </div>
        </div>

        {showMobileSearch && (
          <div className="fixed inset-0 z-50 bg-black/40 flex items-start justify-center p-4 sm:hidden" onClick={() => setShowMobileSearch(false)}>
            <div className="bg-white dark:bg-slate-800 rounded-lg w-full max-w-md p-3" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center gap-2">
                <input autoFocus aria-label="Search mobile" className="w-full rounded-full border border-slate-200 dark:border-slate-700 px-4 py-2 text-sm bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-400" placeholder="Search Tweets, users, hashtags" />
                <button onClick={() => setShowMobileSearch(false)} className="p-2 rounded-md">Close</button>
              </div>
            </div>
          </div>
        )}
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </main>

      {typeof window !== "undefined" && window.location.search.includes("overflowDebug") ? <OverflowInspector /> : null}

      <footer>
        <div className="mx-auto px-4 py-6 text-center text-sm text-slate-500 dark:text-slate-400 border-t border-slate-400 dark:border-slate-800">
          &copy; 2026 Mohd Kamran Khan. All rights reserved.
        </div>
      </footer>
    </div>
  );
}