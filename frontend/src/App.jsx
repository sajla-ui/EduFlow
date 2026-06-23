import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import InstructorDashboard from "./pages/InstructorDashboard";
import ProtectedRoute from "./ProtectedRoute";
import Courses from "./pages/Courses";
import MyCourses from "./pages/MyCourses";
import WebDevelopment from "./pages/WebDevelopment";
import Assignments from "./pages/Assignments";
import Quiz from "./pages/Quiz";
import Profile from "./pages/Profile";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/courses" element={<Courses />} />
      <Route path="/my-courses" element={<MyCourses />} />
      <Route path="/web-development" element={<WebDevelopment />} />
      <Route path="/assignments" element={<Assignments />} />
      <Route path="/quiz" element={<Quiz />} />
      <Route path="/profile" element={<Profile />} />
      <Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>
      <Route
  path="/instructor-dashboard"
  element={
    <ProtectedRoute>
      <InstructorDashboard />
    </ProtectedRoute>
  }
/>
    </Routes>
  );
}

export default App;