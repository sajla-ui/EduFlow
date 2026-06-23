function MyCourses() {
  return (
    <div className="min-h-screen bg-slate-950 text-white p-10">
      <h1 className="text-4xl font-bold text-cyan-400 mb-6">
        My Courses
      </h1>

      <div className="bg-slate-900 p-6 rounded-xl">
        <h2
  className="text-2xl font-bold cursor-pointer text-cyan-400"
  onClick={() => window.location.href = "/web-development"}
>
  Web Development
</h2>
        <p>Enrolled Successfully</p>
      </div>
    </div>
  );
}

export default MyCourses;