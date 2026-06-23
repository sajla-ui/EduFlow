import { useState } from "react";

function WebDevelopment() {
  const [video, setVideo] = useState(
    "https://www.youtube.com/embed/qz0aGYrrlhU"
  );

  const [progress, setProgress] = useState(0);

  return (
    <div className="min-h-screen bg-slate-950 text-white p-10">
      <h1 className="text-4xl font-bold text-cyan-400 mb-8">
        Web Development Course
      </h1>

      <h2 className="text-xl mb-6">
        Progress: {progress}%
      </h2>

      <div className="flex gap-10">

        {/* Lessons List */}
        <div className="w-1/3 space-y-4">

          <button
            onClick={() =>
              setVideo("https://www.youtube.com/embed/qz0aGYrrlhU")
            }
            className="w-full bg-slate-800 p-4 rounded-xl text-left hover:bg-slate-700"
          >
            Lesson 1: HTML Basics
          </button>

          <button
            onClick={() =>
              setVideo("https://www.youtube.com/embed/1Rs2ND1ryYc")
            }
            className="w-full bg-slate-800 p-4 rounded-xl text-left hover:bg-slate-700"
          >
            Lesson 2: CSS Basics
          </button>

          <button
            onClick={() =>
              setVideo("https://www.youtube.com/embed/W6NZfCO5SIk")
            }
            className="w-full bg-slate-800 p-4 rounded-xl text-left hover:bg-slate-700"
          >
            Lesson 3: JavaScript Basics
          </button>

        </div>

        {/* Video Player */}
        <div className="flex-1">
          <iframe
            width="100%"
            height="500"
            src={video}
            title="Course Video"
            allowFullScreen
          ></iframe>

          <div className="mt-6 flex gap-4">

            <button
              onClick={() => setProgress(33)}
              className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg"
            >
              Mark HTML Completed
            </button>

            <button
              onClick={() => setProgress(66)}
              className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg"
            >
              Mark CSS Completed
            </button>

            <button
              onClick={() => setProgress(100)}
              className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg"
            >
              Mark JavaScript Completed
            </button>

          </div>
        </div>

      </div>
    </div>
  );
}

export default WebDevelopment;