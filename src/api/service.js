const API = "http://localhost:5000";

export async function getPosts() {
  const res = await fetch(API + "/posts");
  return await res.json();
}

export async function createPost(data) {
  const res = await fetch(API + "/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return await res.json();
}

export async function toggleLike(post) {
  const updated = { ...post, like_count: post.like_count + 1 };
  const res = await fetch(API + "/posts/" + post.id, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updated)
  });
  return await res.json();
}