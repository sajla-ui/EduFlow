import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
function Register() {
  const navigate = useNavigate();

const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [role, setRole] = useState("student");

const handleRegister = async () => {
  try {
    const res = await axios.post(
      "http://localhost:5000/api/auth/register",
      {
        name,
        email,
        password,
        role,
      }
    );

    alert(res.data.message);
    navigate("/login");
  } catch (error) {
    alert(error.response?.data?.message || "Registration failed");
  }
};
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950">

      <div className="bg-slate-900 p-10 rounded-2xl shadow-2xl w-96">

        <h1 className="text-4xl font-bold text-center text-cyan-400 mb-8">
          Register
        </h1>

        <input
  type="text"
  placeholder="Full Name"
  value={name}
  onChange={(e) => setName(e.target.value)}
  className="w-full p-3 mb-4 rounded-lg bg-slate-800 text-white"
/>

        <input
  type="email"
  placeholder="Email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  className="w-full p-3 mb-4 rounded-lg bg-slate-800 text-white"
/>
   <select
  value={role}
  onChange={(e) => setRole(e.target.value)}
  className="w-full p-3 mb-4 rounded-lg bg-slate-800 text-white"
>
  <option value="student">Student</option>
  <option value="instructor">Instructor</option>
</select>

        <input
  type="password"
  placeholder="Password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  className="w-full p-3 mb-6 rounded-lg bg-slate-800 text-white"
/>

<button
  onClick={handleRegister}
  className="w-full bg-cyan-500 hover:bg-cyan-600 p-3 rounded-lg font-bold text-white"
>
  Create Account
</button>
        <p className="text-center mt-4 text-slate-400">
  Already have an account?{" "}
  <Link
    to="/login"
    className="text-cyan-400 hover:text-cyan-300"
  >
    Login
  </Link>
</p>

      </div>

    </div>
  );
}

export default Register;