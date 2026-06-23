function InstructorDashboard() {
  return (
    <div className="min-h-screen bg-slate-950 text-white p-10">

      <h1 className="text-4xl font-bold mb-8">
        Instructor Dashboard
      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-slate-800 p-6 rounded-2xl">
          <h2 className="text-2xl font-bold text-purple-400">10</h2>
          <p>Courses Created</p>
        </div>

        <div className="bg-slate-800 p-6 rounded-2xl">
          <h2 className="text-2xl font-bold text-cyan-400">250</h2>
          <p>Students</p>
        </div>

        <div className="bg-slate-800 p-6 rounded-2xl">
          <h2 className="text-2xl font-bold text-pink-400">15</h2>
          <p>Assignments</p>
        </div>

      </div>

    </div>
  );
}

export default InstructorDashboard;