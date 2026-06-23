import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-950 text-white flex">
      
      {/* Sidebar */}
      <div className="w-64 bg-slate-900 p-6">
        <h1 className="text-3xl font-bold text-purple-400 mb-10">
          EduFlow
        </h1>

        <ul className="space-y-6">
          <li
            className="hover:text-purple-400 cursor-pointer"
            onClick={() => navigate("/dashboard")}
          >
            Dashboard
          </li>

          <li
            className="hover:text-purple-400 cursor-pointer"
            onClick={() => navigate("/my-courses")}
          >
            My Courses
          </li>

          <li
            className="hover:text-purple-400 cursor-pointer"
            onClick={() => navigate("/courses")}
          >
            Courses
          </li>

          <li
            className="hover:text-purple-400 cursor-pointer"
            onClick={() => navigate("/assignments")}
          >
            Assignments
          </li>

          <li
            className="hover:text-purple-400 cursor-pointer"
            onClick={() => navigate("/quiz")}
          >
            Quiz
          </li>

          <li
            className="hover:text-purple-400 cursor-pointer"
            onClick={() => navigate("/profile")}
          >
            Profile
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-10">
        <h1 className="text-4xl font-bold mb-8">
          Welcome Back 👋
        </h1>

        <div className="grid md:grid-cols-3 gap-6">

          {/* Enrolled Courses */}
          <div className="bg-slate-800 p-6 rounded-2xl">
            <h2 className="text-2xl font-bold text-purple-400">
              5
            </h2>
            <p>Enrolled Courses</p>
          </div>

          {/* Assignments */}
          <div className="bg-slate-800 p-6 rounded-2xl">
            <h2 className="text-2xl font-bold text-cyan-400">
              3
            </h2>
            <p>Pending Assignments</p>
          </div>

          {/* Progress */}
          <div className="bg-slate-800 p-6 rounded-2xl">
            <h2 className="text-2xl font-bold text-pink-400">
              80%
            </h2>
            <p>Progress</p>
          </div>

        </div>

        {/* Recent Activity Section */}
        <div className="mt-10">
          <h2 className="text-2xl font-bold mb-4">
            Recent Activity
          </h2>

          <div className="bg-slate-800 p-4 rounded-xl mb-3">
            ✅ Completed HTML Lesson
          </div>

          <div className="bg-slate-800 p-4 rounded-xl mb-3">
            📋 Submitted Assignment 1
          </div>

          <div className="bg-slate-800 p-4 rounded-xl">
            📝 Attempted Quiz
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;