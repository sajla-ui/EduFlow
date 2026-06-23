import { useState } from "react";

function Quiz() {
  const [score, setScore] = useState(0);

  return (
    <div className="min-h-screen bg-slate-950 text-white p-10">
      <h1 className="text-4xl font-bold text-cyan-400 mb-6">
        Web Development Quiz
      </h1>

      {/* Question 1 */}
      <div className="bg-slate-900 p-6 rounded-xl mb-4">
        <h2>1. HTML stands for?</h2>

        <button
          onClick={() => setScore(score + 1)}
          className="block bg-slate-800 p-3 rounded-lg mb-2 w-full text-left"
        >
          Hyper Text Markup Language
        </button>

        <button className="block bg-slate-800 p-3 rounded-lg mb-2 w-full text-left">
          High Text Machine Language
        </button>
      </div>

      {/* Question 2 */}
      <div className="bg-slate-900 p-6 rounded-xl mb-4">
        <h2>2. Which tag creates a paragraph?</h2>

        <button
          onClick={() => setScore(score + 1)}
          className="block bg-slate-800 p-3 rounded-lg mb-2 w-full text-left"
        >
          &lt;p&gt;
        </button>

        <button className="block bg-slate-800 p-3 rounded-lg mb-2 w-full text-left">
          &lt;h1&gt;
        </button>
      </div>

      {/* Question 3 */}
      <div className="bg-slate-900 p-6 rounded-xl mb-4">
        <h2>3. CSS is used for?</h2>

        <button
          onClick={() => setScore(score + 1)}
          className="block bg-slate-800 p-3 rounded-lg mb-2 w-full text-left"
        >
          Styling Web Pages
        </button>

        <button className="block bg-slate-800 p-3 rounded-lg mb-2 w-full text-left">
          Database Management
        </button>
      </div>

      {/* Question 4 */}
      <div className="bg-slate-900 p-6 rounded-xl mb-4">
        <h2>4. JavaScript is used for?</h2>

        <button
          onClick={() => setScore(score + 1)}
          className="block bg-slate-800 p-3 rounded-lg mb-2 w-full text-left"
        >
          Adding Interactivity
        </button>

        <button className="block bg-slate-800 p-3 rounded-lg mb-2 w-full text-left">
          Creating Tables
        </button>
      </div>

      {/* Question 5 */}
      <div className="bg-slate-900 p-6 rounded-xl mb-4">
        <h2>5. Which symbol is used for CSS classes?</h2>

        <button
          onClick={() => setScore(score + 1)}
          className="block bg-slate-800 p-3 rounded-lg mb-2 w-full text-left"
        >
          .
        </button>

        <button className="block bg-slate-800 p-3 rounded-lg mb-2 w-full text-left">
          #
        </button>
      </div>

      <div className="mt-6 bg-slate-800 p-6 rounded-xl">
        <h2 className="text-2xl font-bold">
          Score: {score} / 5
        </h2>
      </div>
    </div>
  );
}

export default Quiz;