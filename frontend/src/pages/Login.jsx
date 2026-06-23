import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
const [password, setPassword] = useState("");

const handleLogin = async () => {
  try {
    const res = await axios.post(
      "http://localhost:5000/api/auth/login",
      {
        email,
        password,
      }
    );

    localStorage.setItem("token", res.data.token);
    alert("Login successful");
    navigate("/dashboard");
  } catch (error) {
    alert(error.response?.data?.message || "Login failed");
  }
};
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950">

      <div className="bg-slate-900 p-10 rounded-2xl shadow-2xl w-96">

        <h1 className="text-4xl font-bold text-center text-purple-400 mb-8">
          Login
        </h1>

        <input
  type="email"
  placeholder="Email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  className="w-full p-3 mb-4 rounded-lg bg-slate-800 text-white"
/>

        <input
  type="password"
  placeholder="Password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  className="w-full p-3 mb-6 rounded-lg bg-slate-800 text-white"
/>

        <button
  onClick={handleLogin}
  className="w-full bg-purple-500 hover:bg-purple-600 p-3 rounded-lg font-bold text-white"
>
  Sign In
</button>
        <p className="text-center mt-4 text-slate-400">
  Don't have an account?{" "}
  <Link
    to="/register"
    className="text-purple-400 hover:text-purple-300"
  >
    Register
  </Link>
</p>

      </div>

    </div>
  );
}

export default Login;