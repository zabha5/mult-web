import NotificationBadge from "../components/NotificationBadge";
import QuestionCard from "../components/QuestionCard";
import { useState } from "react";

export default function Dashboard() {
  const [notifications] = useState(3);
  const [questions] = useState([
    { id: 1, content: "Who is the current president of Rwanda?" },
    { id: 2, content: "What is the capital of France?" },
  ]);

  const handleAnswerSubmit = (answer) => {
    alert("Answer submitted: " + answer);
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <NotificationBadge count={notifications} />
      </div>

      <div className="bg-white p-6 rounded shadow mb-6">
        <p className="text-gray-700 font-semibold">Balance: 1,500 Frw</p>
        <p className="text-gray-500">Questions remaining today: 5/5</p>
        <button className="mt-3 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded">Withdraw</button>
      </div>

      <h2 className="text-xl font-semibold mb-4">Answer Questions</h2>
      {questions.map(q => (
        <QuestionCard key={q.id} question={q} onSubmit={handleAnswerSubmit} />
      ))}
    </div>
  )
}
