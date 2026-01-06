import { useEffect, useState } from "react";
import { getPosts } from "../api/service";
import Post from "../components/Post";

const DEFAULT = {
  display_name: "Guest User",
  username: "guest",
  bio: "",
  avatar: ""
};

export default function Profile() {
  const [profile, setProfile] = useState(DEFAULT);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem("profile");
    if (stored) setProfile(JSON.parse(stored));
    loadPosts();
  }, []);

  async function loadPosts() {
    try {
      const data = await getPosts();
      setPosts(data.reverse());
    } catch (err) {
      console.error(err);
    }
  }

  function onChange(e) {
    const { name, value } = e.target;
    setProfile((p) => ({ ...p, [name]: value }));
  }

  function onAvatarChange(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setProfile((p) => ({ ...p, avatar: reader.result }));
    reader.readAsDataURL(file);
  }

  function removeAvatar() {
    setProfile((p) => ({ ...p, avatar: "" }));
  }

  async function saveProfile() {
    setMessage("");
    const uname = (profile.username || "").trim();
    if (!/^[a-z0-9_]{3,15}$/i.test(uname)) {
      setMessage("Username must be 3-15 characters (letters, numbers, underscore).");
      return;
    }

    setSaving(true);
    try {
      localStorage.setItem("profile", JSON.stringify(profile));
      setEditing(false);
      setMessage("Profile saved!");
      setTimeout(() => setMessage(""), 2500);
    } catch (err) {
      console.error(err);
      setMessage("Could not save profile.");
    } finally {
      setSaving(false);
    }
  }

  const myPosts = posts.filter((p) => p.username === profile.username);
  const totalLikes = myPosts.reduce((s, p) => s + (p.like_count || 0), 0);

  return (
    <div className="max-w-3xl mx-auto mt-8">
      <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow mb-6">
        <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start">
          <div className="flex-shrink-0">
            {profile.avatar ? (
              <img src={profile.avatar} alt="avatar" className="h-20 w-20 rounded-full object-cover mx-auto sm:mx-0" />
            ) : (
              <div className="h-20 w-20 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-xl mx-auto sm:mx-0">{(profile.display_name || "").split(' ').map(n=>n[0]).slice(0,2).join('')}</div>
            )}
          </div>

          <div className="flex-1 w-full">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <div className="text-center sm:text-left">
                <div className="text-xl font-bold dark:text-slate-100">{profile.display_name}</div>
                <div className="text-sm font-serif text-slate-500 dark:text-slate-400">@{profile.username}</div>
              </div>

              <div className="mt-3 sm:mt-0 flex items-center gap-3 justify-center sm:justify-end w-full">
                {editing ? (
                  <>
                    <button onClick={saveProfile} disabled={saving} className="w-full sm:w-auto px-4 py-2 bg-blue-500 text-white rounded">{saving ? 'Saving...' : 'Save'}</button>
                    <button onClick={() => { setEditing(false); const stored = localStorage.getItem('profile'); if (stored) setProfile(JSON.parse(stored)); }} className="w-full sm:w-auto px-4 py-2 rounded border">Cancel</button>
                  </>
                ) : (
                  <button onClick={() => setEditing(true)} className="w-full sm:w-auto px-4 py-2 rounded-xl border hover:scale-105 hover:bg-slate-50 dark:hover:bg-slate-700">Edit Profile</button>
                )}
              </div>
            </div>

            <div className="mt-3 text-sm text-slate-600 dark:text-slate-300 text-center sm:text-left">{profile.bio || 'No bio yet — tell people who you are.'}</div>

            <div className="mt-3 flex items-center gap-4 text-sm text-slate-500 justify-center sm:justify-start">
              <div><strong>{myPosts.length}</strong> posts</div>
              <div><strong>{totalLikes}</strong> likes</div>
            </div>

            {message && <div className="mt-3 text-sm text-green-600 text-center sm:text-left">{message}</div>}
          </div>
        </div>

        {editing && (
          <div className="mt-6 border-t pt-4">
            <div className="grid grid-cols-1 gap-3">
              <label className="text-sm">Display name
                <input name="display_name" value={profile.display_name} onChange={onChange} className="mt-1 w-full rounded border px-3 py-2 text-gray-700" />
              </label>

              <label className="text-sm">Username
                <input name="username" value={profile.username} onChange={onChange} className="mt-1 w-full rounded border px-3 py-2 text-gray-700" />
                <div className="text-xs text-slate-400 mt-1">3-15 characters. Letters, numbers and underscores only.</div>
              </label>

              <label className="text-sm">Bio
                <textarea name="bio" value={profile.bio} onChange={onChange} maxLength={160} className="mt-1 w-full rounded border px-3 py-2 min-h-[80px] text-gray-700" />
                <div className="text-xs text-slate-400 mt-1">{profile.bio.length}/160</div>
              </label>

              <div>
                <label className="text-sm">Avatar
                  <input type="file" accept="image/*" onChange={onAvatarChange} className="mt-1 block" />
                </label>
                {profile.avatar && (
                  <div className="mt-2 flex items-center gap-3">
                    <button onClick={removeAvatar} className="px-3 py-1 rounded border text-sm">Remove</button>
                    <a href={profile.avatar} download="avatar.png" className="px-3 py-1 rounded border text-sm">Download</a>
                  </div>
                )}
              </div>

            </div>
          </div>
        )}
      </div>

      <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow">
        <h3 className="font-semibold mb-4">Your Posts</h3>

        {myPosts.length === 0 ? (
          <div className="text-center text-slate-500 py-6">No posts yet. Create one from the Home tab.</div>
        ) : (
          <div className="space-y-4">
            {myPosts.map(p => (
              <Post key={p.id} post={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}