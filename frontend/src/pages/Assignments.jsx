import { useState } from "react";

function Assignments() {
  const [status1, setStatus1] = useState("Pending");
const [status2, setStatus2] = useState("Pending");
const [status3, setStatus3] = useState("Pending");

const pendingCount =
  (status1 === "Pending" ? 1 : 0) +
  (status2 === "Pending" ? 1 : 0) +
  (status3 === "Pending" ? 1 : 0);

  return (
    <div className="min-h-screen bg-slate-950 text-white p-10">
      <h1 className="text-4xl font-bold text-cyan-400 mb-6">
        Assignments
      </h1>
      <h2 className="text-xl mb-6">
  Pending Assignments: {pendingCount}
</h2>

      {/* Assignment 1 */}
      <div className="bg-slate-900 p-6 rounded-xl mb-4">
        <h2 className="text-2xl font-bold">
          Web Development Assignment 1
        </h2>

        <p>Create a responsive landing page using HTML and CSS.</p>

        <p className="mt-3">
          Status:
          <span className="text-yellow-400 ml-2">
            {status1}
          </span>
        </p>

        <button
          onClick={() => setStatus1("Submitted ✅")}
          className="mt-4 bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg"
        >
          Submit Assignment
        </button>
      </div>

      {/* Assignment 2 */}
      <div className="bg-slate-900 p-6 rounded-xl mb-4">
        <h2 className="text-2xl font-bold">
          Web Development Assignment 2
        </h2>

        <p>Create a login form using HTML and CSS.</p>

        <p className="mt-3">
          Status:
          <span className="text-yellow-400 ml-2">
            {status2}
          </span>
        </p>

        <button
          onClick={() => setStatus2("Submitted ✅")}
          className="mt-4 bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg"
        >
          Submit Assignment
        </button>
      </div>

      {/* Assignment 3 */}
      <div className="bg-slate-900 p-6 rounded-xl">
        <h2 className="text-2xl font-bold">
          Web Development Assignment 3
        </h2>

        <p>Build a simple calculator using JavaScript.</p>

        <p className="mt-3">
          Status:
          <span className="text-yellow-400 ml-2">
            {status3}
          </span>
        </p>

        <button
          onClick={() => setStatus3("Submitted ✅")}
          className="mt-4 bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg"
        >
          Submit Assignment
        </button>
      </div>
    </div>
  );
}

export default Assignments;