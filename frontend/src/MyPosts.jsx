import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom"; // <-- import
import "./MyPosts.css";

function MyPosts({ userId }) {
  const [posts, setPosts] = useState([]);
  const navigate = useNavigate(); // <-- initialize navigate

  useEffect(() => {
    if (userId) fetchMyPosts();
  }, [userId]);

  const fetchMyPosts = async () => {
    try {
      const res = await axios.get(`http://localhost:8080/posts/user/${userId}`);
      setPosts(res.data.reverse());
    } catch (err) {
      console.error("Error fetching user's posts:", err);
    }
  };

  const handleDelete = async (postId) => {
    try {
      await axios.delete(`http://localhost:8080/posts/delete/${postId}`);
      fetchMyPosts(); // refresh posts
    } catch (err) {
      console.error("Error deleting post:", err);
    }
  };

  return (
    <div className="myposts-page">
      <button className="close-btn" onClick={() => navigate("/home")}>✕</button>
      <h1>My Posts</h1>
      {posts.length === 0 ? (
        <p>You haven't made any posts yet.</p>
      ) : (
        posts.map((post) => (
          <div key={post.id} className="mypost-card">
            <p className="mypost-content">{post.content}</p>
            <button className="delete-btn" onClick={() => handleDelete(post.id)}>✖</button>
          </div>
        ))
      )}
    </div>
  );
}

export default MyPosts;