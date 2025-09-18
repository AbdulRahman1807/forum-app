import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Home.css";
import { useNavigate } from "react-router-dom";


function Home({ userId, username, setUser}) {
     const navigate = useNavigate(); 
  const [posts, setPosts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [newPost, setNewPost] = useState("");

  // Fetch all posts on mount
  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const res = await axios.get("http://localhost:8080/posts/all");
      setPosts(res.data.reverse());
    } catch (err) {
      console.error("Error fetching posts:", err);
    }
  };

  const handleAddPost = async () => {
    if (!newPost.trim()) return;

    try {
      await axios.post(`http://localhost:8080/posts/create/${userId}`, {
        title: "Post", // placeholder
        content: newPost
      });

      setNewPost("");
      setShowModal(false);
      fetchPosts(); // refresh feed
    } catch (err) {
      console.error("Error creating post:", err);
    }
  };

  return (
    <div className="home-page">
      <header className="top-bar">
        <button className="plus-btn" onClick={() => setShowModal(true)}>＋</button>
        <h1 className="logo">FORUM</h1>
       <div className="menu">
  <button className="hamburger">☰</button>
    <div className="dropdown">
  <button onClick={() => navigate("/about")}>About</button>
  <button onClick={() => navigate("/myposts")}>My Posts</button>
  <button onClick={() => { setUser({ username: "", id: null }); navigate("/"); }}>Logout</button>
</div>
</div>
      </header>

      <main className="feed">
        {posts.map((post) => (
          <div key={post.id} className="post-card">
            <h2 className="post-user">@{post.user.username}</h2>
            <p className="post-content">{post.content}</p>
          </div>
        ))}
      </main>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <textarea
              placeholder="What's on your mind?"
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
            />
            <button onClick={handleAddPost}>Post</button>
            <button className="cancel-btn" onClick={() => setShowModal(false)}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;