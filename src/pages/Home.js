import React, { useEffect, useState } from "react";
import { Button, Card, Col, Container, Row } from "react-bootstrap";
import JoinQuizIcon from "../assests/images/svg/join-quiz-icon.svg";
import { Link } from "react-router-dom";
import axiosInstance from "../axios";

const Home = () => {
  const [activeQuiz, setAcctiveQuiz] = useState([]);

  const getActiveQuiz = () => {
    axiosInstance
      .get("getActiveQuiz")
      .then(function (res) {
        const data = res.data.data;
        setAcctiveQuiz(data);
        console.log("Active Quiz ==>", data);
      })
      .catch(function (error) {
        console.log("Axios Error ==>", error);
      });
  };

  useEffect(() => {
    getActiveQuiz();
  }, []);

  return (
    <div className="d-flex align-items-center min-h-screen">
      <Container>
        <Row>
          <Col className="text-center">
            <h1 className="home-title display-1 fw-bold">QuizMaster Live</h1>
            <p className="text-old-lavender">
              Real-time quiz competitions with instant scoring and live
              leaderboards
            </p>
            {/* <p className="text-old-lavender">
              Real-time quiz competitions with instant scoring and live
              leaderboards
            </p> */}
          </Col>
        </Row>
        <Row className="pt-5">
          {activeQuiz.map((quiz) => {
            console.log(quiz);

            return (
              <Col key={quiz.id}>
                <Card className="join-now-card rounded-4 shadow-sm">
                  <Link
                    to={"/join-quiz"}
                    state={{ quiz }}
                    className="text-decoration-none bg-transparent"
                  >
                    <Card.Body className="d-flex flex-column gap-3 p-4">
                      <Card.Img
                        src={JoinQuizIcon}
                        className="join-now-card-img p-3 rounded-4"
                      />
                      <Card.Title as={"h2"} className="text-black fw-bold mb-0">
                        Join Quiz
                      </Card.Title>
                      <Card.Text as={"p"} className="text-old-lavender mb-0">
                        {quiz.quiz_name}
                      </Card.Text>
                      {/* <Card.Text as={"p"} className="text-old-lavender mb-0">
                    Enter a room code and compete with other players in
                    real-time
                  </Card.Text> */}
                      <Button className="join-now-btn">Join Now</Button>
                    </Card.Body>
                  </Link>
                </Card>
              </Col>
            );
          })}
        </Row>
      </Container>
    </div>
  );
};

export default Home;
