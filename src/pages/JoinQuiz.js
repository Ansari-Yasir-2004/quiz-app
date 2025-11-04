import React, { useEffect, useState } from "react";
import { Button, Card, Col, Container, Form, Row } from "react-bootstrap";
import JoinQuizIcon from "../assests/images/svg/join-quiz-icon.svg";
import { useLocation, useNavigate } from "react-router-dom";
import axiosInstance from "../axios";
import { useDispatch } from "react-redux";
import { addQuizId, addUsername } from "../redux manager/action";

const JoinQuiz = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const activeQuiz = location.state || {};

  const [username, setUsername] = useState("");

  const dispatch = useDispatch();
  // const usernameData = useSelector((state) => state.username);
  // const quizIdData = useSelector((state) => state.quizId);

  // console.log("Quiz Id ==>", activeQuiz.quiz.id);
  // console.log("Quiz Name ==>", activeQuiz.quiz.quiz_name);

  const addQuizUser = () => {
    // console.log("=============>",   activeQuiz.quiz.id,username,activeQuiz.quiz.quiz_name,);

    axiosInstance
      .post("addQuizUser", {
        quiz_id: activeQuiz.quiz.id,
        user_name: username,
        quiz_name: activeQuiz.quiz.quiz_name,
      })
      .then(function (res) {
        const quizId = res.data.data.id;
        console.log("Add Quiz User Id ==>", quizId);
      })
      .catch(function (error) {
        console.log("Axios Error ==>", error);
      });
  };

  const HandleSubmit = () => {
    if (username === "") {
      alert("Please enter username");
    } else {
      addQuizUser();
      navigate("/quiz");
      dispatch(addUsername(username));
      dispatch(addQuizId(activeQuiz.quiz.id));
    }
  };

  useEffect(() => {
    console.log("Received Data ==>", activeQuiz.quiz);
  }, []);

  return (
    <div className="d-flex align-items-center min-h-screen">
      <Container>
        <Button
          variant="outline-warning"
          className="mb-4 text-black border-0"
          onClick={() => navigate("/")}
        >
          <span className="me-1">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 28 28"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-arrow-left w-4 h-4 mr-2"
            >
              <path d="m12 19-7-7 7-7m7 7H5" />
            </svg>
          </span>
          Back
        </Button>
        <Row>
          <Col>
            <Card>
              <Card.Body className="d-flex flex-column p-4">
                <Card.Img
                  src={JoinQuizIcon}
                  className="join-now-card-img p-3 w-25 rounded-4 mx-auto mb-3"
                />
                <Card.Title
                  as={"h2"}
                  className="join-quiz-title fw-bold mx-auto"
                >
                  Join Quiz Room
                </Card.Title>
                <Card.Text
                  as={"p"}
                  className="text-old-lavender text-center mb-4"
                >
                  Enter the room code to start playing
                </Card.Text>
                <Form className="w-100">
                  <Form.Group
                    className="mb-3"
                    controlId="exampleForm.ControlInput1"
                  >
                    <Form.Label className="fw-bold">Your Username</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Choose a display name"
                      className="username-input"
                      onChange={(e) => setUsername(e.target.value)}
                      value={username}
                    />
                  </Form.Group>
                </Form>
                <Button
                  onClick={() => HandleSubmit()}
                  className="join-quiz-btn"
                >
                  Join Quiz
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default JoinQuiz;
