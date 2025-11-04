import React from "react";
import { Button, Card, Col, Container, Form, Row } from "react-bootstrap";
import JoinQuizIcon from "../assests/images/svg/join-quiz-icon.svg";
import { useNavigate } from "react-router-dom";

const JoinQuiz = () => {
  const navigate = useNavigate();

  return (
    <div className="d-flex align-items-center min-h-screen">
      <Container>
        <Button variant="outline-warning" className="mb-4 text-black border-0" onClick={() => navigate("/")}>
          <span className="me-1">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 28 28"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-arrow-left w-4 h-4 mr-2"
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
                <Card.Title as={"h2"} className="join-quiz-title fw-bold mx-auto">
                  Join Quiz Room
                </Card.Title>
                <Card.Text as={"p"} className="text-old-lavender text-center mb-4">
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
                    />
                  </Form.Group>
                </Form>
                <Button onClick={() => navigate("/quiz")} className="join-quiz-btn">Join Quiz</Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default JoinQuiz;
