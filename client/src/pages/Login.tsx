import { useNavigate } from "react-router-dom";
import { useState, useContext } from "react";
import API from "../api/axios";
import { AuthContext } from "../context/AuthContext";


const Login = () => {
  const { setToken } = useContext(AuthContext);
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await API.post("/auth/login", {
        email,
        password,
      });

      // store token
      setToken(res.data.token);

      alert("Login successful ✅");

      // go to dashboard
      navigate("/dashboard");
    } catch (error) {
      console.error(error);
      alert("Login failed ❌");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Login</h2>

      <input
        type="email"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <br /><br />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <br /><br />

      <button onClick={handleLogin}>Login</button>
    </div>
  );
};

export default Login;