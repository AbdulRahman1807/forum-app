import { Routes, Route } from "react-router-dom";
import { useState } from "react";
import Login from "./Login";
import Home from "./Home";
import About from "./About";
import MyPosts from "./MyPosts";

function App() {
  const [user, setUser] = useState({ username: "", id: null });

  return (
    <Routes>
      <Route path="/" element={<Login onLogin={(username, id) => setUser({ username, id })} />} />
      <Route 
  path="/home" 
  element={
    <Home 
      username={user.username} 
      userId={user.id} 
      setUser={setUser} // pass setUser here
    />
  } 
/>
      <Route path="/about" element={<About />} />
      <Route path="/myposts" element={<MyPosts userId={user.id} />} />
    </Routes>
  );
}

export default App;