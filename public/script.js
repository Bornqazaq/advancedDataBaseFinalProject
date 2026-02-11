const API = "http://localhost:5001/api";

// LOGIN
async function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const res = await fetch(`${API}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  const data = await res.json();

  if (data.token) {
    localStorage.setItem("token", data.token);
    window.location.href = "posts.html";
  } else {
    alert(data.message);
  }
}

// REGISTER
async function register() {
  const name = document.getElementById("regName").value;
  const email = document.getElementById("regEmail").value;
  const password = document.getElementById("regPassword").value;

  const res = await fetch(`${API}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password }),
  });

  const data = await res.json();

  alert(data.message);
}

// LOAD POSTS
async function loadPosts() {
  const res = await fetch(`${API}/posts`);
  const posts = await res.json();

  const container = document.getElementById("posts");
  if (!container) return;

  container.innerHTML = "";

  posts.forEach((post) => {
    const div = document.createElement("div");
    div.innerHTML = `
      <h3>${post.title}</h3>
      <p>${post.description}</p>
      <p><b>Country:</b> ${post.country}</p>
      <p><b>Likes:</b> ${post.likesCount}</p>
      <button onclick="viewPost('${post._id}')">View</button>
      <hr>
    `;
    container.appendChild(div);
  });
}

// VIEW POST
function viewPost(id) {
  window.location.href = `post.html?id=${id}`;
}

// CREATE PAGE
function goToCreate() {
  window.location.href = "create.html";
}

// LOGOUT
function logout() {
  localStorage.removeItem("token");
  window.location.href = "index.html";
}

// AUTO LOAD POSTS
if (window.location.pathname.includes("posts.html")) {
  loadPosts();
}

// GET ID FROM URL
function getPostId() {
  const params = new URLSearchParams(window.location.search);
  return params.get("id");
}

// LOAD POST DETAILS
async function loadPostDetails() {
  const id = getPostId();
  if (!id) return;

  const res = await fetch(`${API}/posts/${id}`);
  const post = await res.json();

  const container = document.getElementById("postDetails");
  if (!container) return;

  container.innerHTML = `
    <h2>${post.title}</h2>
    <p>${post.description}</p>
    <p><b>Country:</b> ${post.country}</p>
    <p><b>Likes:</b> ${post.likesCount}</p>
    <button onclick="likePost()">Like</button>
  `;

  loadComments();
}

// LIKE POST
async function likePost() {
  const id = getPostId();
  const token = localStorage.getItem("token");

  await fetch(`${API}/posts/${id}/like`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  loadPostDetails();
}

// LOAD COMMENTS
async function loadComments() {
  const id = getPostId();

  const res = await fetch(`${API}/posts/${id}/comments`);
  const comments = await res.json();

  const container = document.getElementById("comments");
  container.innerHTML = "";

  comments.forEach((comment) => {
    const div = document.createElement("div");
    div.innerHTML = `
      <p><b>${comment.authorId.name}:</b> ${comment.text}</p>
      <hr>
    `;
    container.appendChild(div);
  });
}

// ADD COMMENT
async function addComment() {
  const id = getPostId();
  const token = localStorage.getItem("token");
  const text = document.getElementById("commentText").value;

  await fetch(`${API}/posts/${id}/comments`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ text }),
  });

  document.getElementById("commentText").value = "";
  loadComments();
}

// BACK
function goBack() {
  window.location.href = "posts.html";
}

// AUTO LOAD DETAILS
if (window.location.pathname.includes("post.html")) {
  loadPostDetails();
}

// CREATE POST
async function createPost() {
  const token = localStorage.getItem("token");

  const title = document.getElementById("title").value;
  const description = document.getElementById("description").value;
  const country = document.getElementById("country").value;

  const tagsInput = document.getElementById("tags").value;
  const photosInput = document.getElementById("photos").value;

  const tags = tagsInput ? tagsInput.split(",").map((t) => t.trim()) : [];
  const photos = photosInput ? photosInput.split(",").map((p) => p.trim()) : [];

  await fetch(`${API}/posts`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      title,
      description,
      country,
      tags,
      photos,
    }),
  });

  window.location.href = "posts.html";
}
