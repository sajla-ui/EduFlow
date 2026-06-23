import { useState, useEffect } from "react";
import axios from "axios";

function Courses() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/courses")
      .then((res) => {
        setCourses(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white p-10">
      <h1 className="text-4xl font-bold text-cyan-400 mb-6">
        Available Courses
      </h1>

      {courses.map((course) => (
        <div
          key={course._id}
          className="bg-slate-900 p-6 rounded-xl mb-4"
        >
          <h2 className="text-2xl font-bold">{course.title}</h2>
          <p>{course.description}</p>
          <p className="text-cyan-400">
            Instructor: {course.instructor}
          </p>
          <button
  onClick={async () => {
  try {
    await axios.post(
      "http://localhost:5000/api/enrollments/enroll",
      {
        studentEmail: "sajla@gmail.com",
        courseTitle: course.title,
      }
    );

    alert(`Successfully enrolled in ${course.title}`);
  } catch (error) {
    alert("Enrollment failed");
  }
}}
  className="mt-4 bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg"
>
  Enroll Now
</button>
        </div>
      ))}
    </div>
  );
}

export default Courses;