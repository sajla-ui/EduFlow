function Profile() {
  return (
    <div className="min-h-screen bg-slate-950 text-white p-10">
      <h1 className="text-4xl font-bold text-cyan-400 mb-6">
        Student Profile
      </h1>

      <div className="bg-slate-900 p-6 rounded-xl">
        <p><strong>Name:</strong> Sajla Fathima</p>
        <p><strong>Email:</strong> sajla@gmail.com</p>
        <p><strong>Course:</strong> Web Development</p>
        <p><strong>Progress:</strong> 80%</p>
        <p><strong>Assignments Submitted:</strong> 3</p>
        <p><strong>Quiz Score:</strong> 4/5</p>
      </div>
    </div>
  );
}

export default Profile;