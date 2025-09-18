import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import './Login.css';

function Login({ onLogin }) {
  const [signupUsername, setSignupUsername] = React.useState("");
  const [signupEmail, setSignupEmail] = React.useState("");
  const [signupPassword, setSignupPassword] = React.useState("");

  const [loginUsername, setLoginUsername] = React.useState("");
  const [loginPassword, setLoginPassword] = React.useState("");

  const [message, setMessage] = React.useState("");
  const [messageType, setMessageType] = React.useState(""); 

  const navigate = useNavigate();

  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => {
        setMessage("");
        setMessageType("");
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  // SIGNUP handler
const handleSignup = async (e) => {
  e.preventDefault();

  if (!signupUsername || !signupEmail || !signupPassword) return;

  if (signupUsername.length < 3 || signupUsername.length > 16 ) {
    setMessage("Username must be between 3-16 characters");
    setMessageType("error");
    return;
  }

  if (signupPassword.length < 6 || signupPassword.length > 16 ) {
    setMessage("Password must be between 6-16 characters");
    setMessageType("error");
    return;
  }

  try {
    await axios.post("http://localhost:8080/auth/signup", {
      username: signupUsername,
      email: signupEmail,
      password: signupPassword,
    });

    setMessage("Signup successful! Please log in with your new account.");
    setMessageType("success");

    document.getElementById("chk").checked = true;

    setSignupUsername("");
    setSignupEmail("");
    setSignupPassword("");
  } catch (err) {
    setMessage(err.response?.data || "Server not reachable");
    setMessageType("error");
  }
};

  // LOGIN handler
  const handleLogin = async (e) => {
  e.preventDefault();
  if (!loginUsername || !loginPassword) return;

  try {
    const res = await axios.post("http://localhost:8080/auth/login", {
      username: loginUsername,
      password: loginPassword,
    });

    const data = res.data;

    if (typeof data === "string") {
      // Backend returned an error message
      setMessage(data);
      setMessageType("error");
    } else if (data && data.id) {
      // Successful login
      setMessage("Login successful");
      setMessageType("success");
      onLogin(data.username, data.id);
      navigate("/home");
    } else {
      setMessage("Unexpected response from server");
      setMessageType("error");
    }
  } catch (err) {
    setMessage(err.response?.data || "Server not reachable");
    setMessageType("error");
  }
};
  return (
    <div className="main">
      <div className="logo-text">FORUM</div>
      <input type="checkbox" name="chk" id="chk" aria-hidden="true" />

      {message && <div className={`message ${messageType}`}>{message}</div>}

      <div className="signup">
        <form>
          <label htmlFor="chk" aria-hidden="true">SIGNUP</label>
          <input
            type="text"
            placeholder="username"
            value={signupUsername}
            onChange={(e) => setSignupUsername(e.target.value)}
            maxLength="16"
            autoFocus
            required
          />
          <input
            type="email"
            placeholder="email"
            value={signupEmail}
            onChange={(e) => setSignupEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="password"
            value={signupPassword}
            onChange={(e) => setSignupPassword(e.target.value)}
            required
          />
          <button onClick={handleSignup}>SIGN UP</button>
        </form>
      </div>

      <div className="login">
        <form>
          <label htmlFor="chk" aria-hidden="true">LOGIN</label>
          <input
            type="text"
            placeholder="username"
            value={loginUsername}
            onChange={(e) => setLoginUsername(e.target.value)}
            maxLength="16"
            required
          />
          <input
            type="password"
            placeholder="password"
            value={loginPassword}
            onChange={(e) => setLoginPassword(e.target.value)}
            required
          />
          <button onClick={handleLogin}>LOGIN</button>
        </form>
      </div>
    </div>
  );
}

export default Login;