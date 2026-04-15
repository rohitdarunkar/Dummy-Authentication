import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {
  setError("");

  try {
    const res = await fetch("https://dummyjson.com/users");
    const data = await res.json();

    const user = data.users.find(
      (u) =>
        u.username === username.trim() &&
        u.password === password.trim()
    );

    if (user) {
      localStorage.setItem("id", user.id);
      navigate("/profile");
    } else {
      setError("Invalid credentials");
    }
  } catch {
    setError("Something went wrong");
  }
};

  return (
    <div className="container">
      <h1>Login</h1>

      <label>Username</label>
      <input
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <label>Password</label>
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      {error && <p style={{ color: "red" }}>{error}</p>}

      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login;