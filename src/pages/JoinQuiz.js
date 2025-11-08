import React, { useEffect, useRef, useState } from "react";
import { Button, Card, Col, Container, Form, Row } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import axiosInstance from "../axios";
import { addQuizUserId, addUsername, addQuizId } from "../redux manager/action";
import JoinQuizIcon from "../assests/images/svg/join-quiz-icon.svg";
import { Toast } from "primereact/toast";

const JoinQuiz = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const toast = useRef(null);

  const { quiz_id, quiz_name } = useParams();

  // 🔹 Redux state
  const { username: storedUsername, quizUserId, quizId } = useSelector((state) => state);

  // 🔹 Local state
  const [username, setUsername] = useState("");

  // ✅ Keep local username in sync with Redux
  useEffect(() => {
    if (storedUsername) {
      setUsername(storedUsername);
    }
  }, [storedUsername]);

  // ✅ Helper condition - user already joined this same quiz
  const isAlreadyJoined =
    storedUsername && quizUserId && quizId?.toString() === quiz_id?.toString();

  // 🔹 Function to register quiz user
  const addQuizUser = async () => {
    if (!username.trim()) {
      toast.current.show({
        severity: "warn",
        summary: "Warning",
        detail: "Please enter your username",
        life: 700,
      });
      return;
    }

    try {
      const response = await axiosInstance.post("addQuizUser", {
        quiz_id,
        name: username,
        quiz_name,
      });

      if (response.data.status === 1) {
        toast.current.show({
          severity: "success",
          summary: "Success",
          detail: "Joined quiz successfully!",
          life: 700,
        });

        dispatch(addUsername(username));
        dispatch(addQuizUserId(response.data.data.id));
        dispatch(addQuizId(quiz_id));
        setUsername("");

        setTimeout(() => {
          navigate(`/quiz/${quiz_id}`);
        }, 500);
      } else {
        toast.current.show({
          severity: "error",
          summary: "Error",
          detail: "Failed to join quiz",
          life: 700,
        });
      }
    } catch (error) {
      console.error("❌ Axios Error:", error);
      toast.current.show({
        severity: "error",
        summary: "Server Error",
        detail: "Please try again later",
        life: 700,
      });
    }
  };

  // 🔹 Continue if already joined
  const handleContinue = () => {
    navigate(`/quiz/${quiz_id}`);
  };

  return (
    <div className="d-flex align-items-center min-h-screen">
      <Toast ref={toast} />
      <Container>
        {/* ---------- Back Button ---------- */}
        <Button
          variant="outline-warning"
          className="mb-4 text-black border-0 d-flex align-items-center gap-2"
          onClick={() => navigate(`/quiz-app/${quiz_id}`)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="22"
            height="22"
            viewBox="0 0 28 28"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m12 19-7-7 7-7m7 7H5" />
          </svg>
          Back
        </Button>

        {/* ---------- Join Quiz Card ---------- */}
        <Row className="justify-content-center">
          <Col md={6}>
            <Card className="shadow-sm rounded-4">
              <Card.Body className="d-flex flex-column align-items-center p-4">
                <Card.Img
                  src={JoinQuizIcon}
                  alt="Join Quiz"
                  className="p-3 w-25 rounded-4 mb-3"
                />

                <Card.Title as="h2" className="fw-bold text-center">
                  {isAlreadyJoined ? "Welcome Back!" : "Join Quiz Room"}
                </Card.Title>

                <Card.Text className="text-old-lavender text-center mb-4">
                  {isAlreadyJoined
                    ? `You are logged in as "${storedUsername}"`
                    : "Enter your username to join the quiz"}
                </Card.Text>

                {/* ---------- Conditional Rendering ---------- */}
                {isAlreadyJoined ? (
                  <Button
                    variant="success"
                    className="join-quiz-btn mt-2"
                    onClick={handleContinue}
                  >
                    Continue Quiz
                  </Button>
                ) : (
                  <>
                    <Form className="w-100">
                      <Form.Group controlId="usernameInput" className="mb-3">
                        <Form.Label className="fw-bold">
                          Your Username
                        </Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="Choose a display name"
                          value={username}
                          onChange={(e) => setUsername(e.target.value)}
                        />
                      </Form.Group>
                    </Form>

                    <Button
                      variant="primary"
                      className="join-quiz-btn mt-2"
                      onClick={addQuizUser}
                    >
                      Join Quiz
                    </Button>
                  </>
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default JoinQuiz;
