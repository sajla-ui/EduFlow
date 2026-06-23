import { motion } from "framer-motion";
import { Link } from "react-router-dom";
function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 text-white">

      {/* Navbar */}
      <nav className="flex justify-between items-center px-10 py-6">
        <h1 className="text-3xl font-bold text-purple-500">
          EduFlow
        </h1>

        <div className="space-x-6">
          <a href="#" className="hover:text-purple-400">Home</a>
          <a href="#" className="hover:text-purple-400">Courses</a>
          <a href="#" className="hover:text-purple-400">About</a>

          <Link to="/login">
  <button className="bg-purple-600 px-5 py-2 rounded-lg hover:bg-purple-700">
    Login
  </button>
</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center mt-24">

        <motion.h1
  initial={{ opacity: 0, y: 50 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1 }}
  className="text-7xl font-extrabold"
>
  Learn Smarter with
  <span className="text-purple-500"> EduFlow</span>
</motion.h1>

        <p className="mt-6 text-xl text-slate-400 max-w-2xl">
          Manage courses, track progress, submit assignments,
          and learn in a modern digital environment.
        </p>

        <div className="mt-10 space-x-4">
          <motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  className="bg-purple-600 px-8 py-3 rounded-xl hover:bg-purple-700"
>
  Get Started
</motion.button>

          <button className="border border-purple-500 px-8 py-3 rounded-xl">
            Explore Courses
          </button>
        </div>

      </section>
      <section className="mt-32 px-10">

  <h2 className="text-4xl font-bold text-center mb-12">
    Why Choose EduFlow?
  </h2>

  <div className="grid md:grid-cols-3 gap-8">

    <div className="bg-slate-800/50 backdrop-blur-lg p-8 rounded-2xl">
      <h3 className="text-2xl font-bold text-purple-400">
        Course Management
      </h3>

      <p className="mt-4 text-slate-300">
        Create, manage and organize courses easily.
      </p>
    </div>

    <div className="bg-slate-800/50 backdrop-blur-lg p-8 rounded-2xl">
      <h3 className="text-2xl font-bold text-cyan-400">
        Progress Tracking
      </h3>

      <p className="mt-4 text-slate-300">
        Track learning progress in real time.
      </p>
    </div>

    <div className="bg-slate-800/50 backdrop-blur-lg p-8 rounded-2xl">
      <h3 className="text-2xl font-bold text-pink-400">
        Assignment System
      </h3>

      <p className="mt-4 text-slate-300">
        Submit and evaluate assignments digitally.
      </p>
    </div>

  </div>

</section>
{/* Popular Courses */}

<section className="mt-32 px-10">

  <h2 className="text-4xl font-bold text-center mb-12">
    Popular Courses
  </h2>

  <div className="grid md:grid-cols-3 gap-8">

    <div className="bg-slate-800/50 backdrop-blur-lg rounded-2xl p-6 hover:scale-105 transition">
      <h3 className="text-2xl font-bold text-purple-400">
        Web Development
      </h3>

      <p className="mt-4 text-slate-300">
        Learn HTML, CSS, JavaScript and React.
      </p>

      <button className="mt-6 bg-purple-600 px-4 py-2 rounded-lg">
        Enroll Now
      </button>
    </div>

    <div className="bg-slate-800/50 backdrop-blur-lg rounded-2xl p-6 hover:scale-105 transition">
      <h3 className="text-2xl font-bold text-cyan-400">
        Python Programming
      </h3>

      <p className="mt-4 text-slate-300">
        Master Python from beginner to advanced.
      </p>

      <button className="mt-6 bg-cyan-600 px-4 py-2 rounded-lg">
        Enroll Now
      </button>
    </div>

    <div className="bg-slate-800/50 backdrop-blur-lg rounded-2xl p-6 hover:scale-105 transition">
      <h3 className="text-2xl font-bold text-pink-400">
        Data Structures
      </h3>

      <p className="mt-4 text-slate-300">
        Learn DSA and problem-solving techniques.
      </p>

      <button className="mt-6 bg-pink-600 px-4 py-2 rounded-lg">
        Enroll Now
      </button>
    </div>

  </div>

</section>
<footer className="mt-32 py-10 text-center border-t border-slate-700">

  <h2 className="text-2xl font-bold text-purple-400">
    EduFlow
  </h2>

  <p className="text-slate-400 mt-3">
    Smart Course Management System
  </p>

  <p className="text-slate-500 mt-4">
    © 2026 EduFlow. All Rights Reserved.
  </p>

</footer>

    </div>
  );
}

export default Home;