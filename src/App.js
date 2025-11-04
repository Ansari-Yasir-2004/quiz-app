import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import JoinQuiz from "./pages/JoinQuiz";
import Quiz from "./pages/Quiz";

function App() {
  return (
    <BrowserRouter basename="/quiz-app">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/join-quiz" element={<JoinQuiz />} />
        <Route path="/quiz" element={<Quiz />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
