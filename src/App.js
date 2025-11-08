import React, { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter, Routes, Route, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Home from "./pages/Home";
import JoinQuiz from "./pages/JoinQuiz";
import Quiz from "./pages/Quiz";
import Result from "./pages/Result";
import { clearStore } from "./redux manager/action";

// ✅ Wrapper component to detect quiz-app/:id changes
function AppRoutes() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { quizId } = useSelector((state) => state);

  useEffect(() => {
    // 🔹 Only clear when both IDs exist and are different
    if (quizId && id && quizId.toString() !== id.toString()) {
      console.log("🧹 Quiz ID changed — clearing Redux store");
      dispatch(clearStore());
    }
  }, [id, quizId]);

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/join-quiz/:quiz_id/:quiz_name" element={<JoinQuiz />} />
      <Route path="/quiz/:quiz_id" element={<Quiz />} />
      <Route path="/result/:quiz_id/:quiz_user_id" element={<Result />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Main quiz-app wrapper route */}
        <Route path="/quiz-app/:id/*" element={<AppRoutes />} />

        {/* Fallback for direct URLs (without :id) */}
        <Route path="/*" element={<AppRoutes />} />
      </Routes>
    </BrowserRouter>
  );
}
