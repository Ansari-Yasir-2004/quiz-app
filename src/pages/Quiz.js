import React, { useEffect, useRef, useState } from "react";
import { Button, Col, Container, Form, Row } from "react-bootstrap";
import axiosInstance from "../axios";
import { useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { Toast } from "primereact/toast";

const Quiz = () => {
  const username = useSelector((state) => state.username);
  const quizUserId = useSelector((state) => state.quizUserId);
  const { quiz_id } = useParams();
  const navigate = useNavigate();
  const toast = useRef(null);

  const [questions, setQuestions] = useState([]);
  const [selectedAnswers, setSelectedAnswers] = useState({});

  // ✅ Fetch quiz questions
  const getActiveQuizQuestionsByQuizId = (id) => {
    axiosInstance
      .get(`getActiveQuizQuestionsByQuizId/${id}`)
      .then((res) => {
        setQuestions(res.data.data);
      })
      .catch((error) => {
        console.error("Error fetching questions:", error);
      });
  };

  useEffect(() => {
    if (quiz_id) getActiveQuizQuestionsByQuizId(quiz_id);
  }, [quiz_id]);

  // ✅ Option select handler
  const handleOptionChange = (questionId, questionText, selectedOption, correctOption) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: {
        question_id: questionId,
        question_text: questionText,
        selected_option: selectedOption,
        correct_option: correctOption,
      },
    }));
  };

  // ✅ Submit answers
  const handleSubmit = async () => {
    const answersArray = Object.values(selectedAnswers);

    if (answersArray.length !== questions.length) {
      alert("⚠️ Please answer all questions before submitting!");
      return;
    }

    const payload = {
      quiz_user_id: quizUserId,
      quiz_id: quiz_id,
      answers: answersArray,
    };

    try {
      const res = await axiosInstance.post(`submitQuizAnswers`, payload);
      console.log("Submit Response:", res.data);

      if (res.data.status === 1) {
        toast.current.show({
          severity: "success",
          summary: "Success",
          detail: "Answers submitted successfully!",
          life: 700,
        });
        // ✅ Redirect to Result Page
        setTimeout(() => {
          navigate(`/result/${quiz_id}/${quizUserId}`);
        }, 500);
      } else {
        toast.current.show({
          severity: "error",
          summary: "Error",
          detail: "Failed to submitting!",
          life: 700,
        });
      }
    } catch (error) {
      console.error("Submit Error:", error);
      toast.current.show({
        severity: "error",
        summary: "Error",
        detail: "Error submitting answers!",
        life: 700,
      });
    }
  };

  return (
    <div className="min-h-screen">
      <Toast ref={toast} />
      <Container className="px-3 py-4">
        <Row className="mx-0">
          <Col className="d-flex justify-content-between align-items-center">
            <h2 className="fw-bold mb-4">Hi, {username || "User"}!</h2>
          </Col>
        </Row>

        <Row className="mx-0">
          {questions.map((value, index) => (
            <Col key={index} sm={12} className="bg-white p-3 rounded-2 mb-4">
              <h4 className="mb-3 fw-bold">Question {index + 1}</h4>
              <h2 className="mb-3 fw-bold">{value?.question_text}</h2>

              <Form>
                {["a", "b", "c", "d"].map((opt) => (
                  <div key={opt} className="option-btn position-relative mb-2">
                    <Form.Check
                      type="radio"
                      id={`option_${opt}_${index}`}
                      label={value[`option_${opt}`]}
                      name={`question_${index}`}
                      value={opt.toUpperCase()}
                      checked={
                        selectedAnswers[value.id]?.selected_option === opt.toUpperCase()
                      }
                      onChange={() =>
                        handleOptionChange(
                          value.id,
                          value.question_text,
                          opt.toUpperCase(),
                          value.correct_option
                        )
                      }
                      className="ps-0"
                    />
                  </div>
                ))}
              </Form>
            </Col>
          ))}

          {/* ✅ Submit Button */}
          {questions.length > 0 && (
            <Col sm={12} className="text-center mt-4">
              <Button
                className="fw-bold px-4 py-2"
                variant="primary"
                onClick={handleSubmit}
              >
                Submit Answers
              </Button>
            </Col>
          )}
        </Row>
      </Container>
    </div>
  );
};

export default Quiz;
