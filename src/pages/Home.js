import React, { useEffect, useState } from "react";
import { Button, Card, Col, Container, Row, Spinner } from "react-bootstrap";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import axiosInstance from "../axios";
import JoinQuizIcon from "../assests/images/svg/join-quiz-icon.svg";
import TrophyIcon from "../assests/images/svg/trophy-icon.svg";
import { addQuizId } from "../redux manager/action";

const Home = () => {

  const { id } = useParams();
  const dispatch = useDispatch();
  const { quizUserId } = useSelector((state) => state);

  const [activeQuiz, setActiveQuiz] = useState([]);
  const [pastResults, setPastResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [resultLoading, setResultLoading] = useState(false);

  // 🔹 Fetch active quiz by ID
  const getActiveQuiz = async () => {
    try {
      setLoading(true);
      const res = await axiosInstance.get(`getActiveQuizById/${id}`);
      const data = res.data?.data;

      // ✅ Convert to array if single object
      setActiveQuiz(Array.isArray(data) ? data : data ? [data] : []);
    } catch (error) {
      console.error("❌ Error fetching active quizzes:", error);
      setActiveQuiz([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      getActiveQuiz();
    }
  }, [id]);

  // 🔹 Fetch user's quiz results
  const getUserResults = async () => {
    try {
      if (!quizUserId) return; // skip if user not joined yet
      setResultLoading(true);
      const res = await axiosInstance.get(`getAllQuizUserSummary/${quizUserId}`);
      setPastResults(res.data?.data || []);
    } catch (error) {
      console.error("❌ Error fetching quiz results:", error);
    } finally {
      setResultLoading(false);
    }
  };

  useEffect(() => {
    if (quizUserId || id) {
      getUserResults();
    }
  }, [quizUserId]);

  const handleJoinQuiz = (quiz) => {
    dispatch(addQuizId(quiz.id));
  };

  return (
    <div className="d-flex align-items-center min-h-screen">
      <Container>
        {/* ---------- HEADER ---------- */}
        <Row>
          <Col className="text-center">
            <h1 className="home-title display-1 fw-bold">QuizMaster Live</h1>
            <p className="text-old-lavender">
              Real-time quiz competitions with instant scoring and results
            </p>
          </Col>
        </Row>

        {/* ---------- ACTIVE QUIZZES ---------- */}
        <Row className="pt-5">
          <Col sm={12}>
            <h3 className="fw-bold mb-4 text-primary">🎯 Active Quizzes</h3>
          </Col>

          {loading ? (
            <div className="text-center py-5">
              <Spinner animation="border" variant="primary" />
              <p className="mt-2 text-muted">Loading active quizzes...</p>
            </div>
          ) : activeQuiz.length === 0 ? (
            <Col className="text-center text-muted">
              <p>No active quizzes available right now.</p>
            </Col>
          ) : (
            activeQuiz.map((quiz) => {
              const quizNameSlug = quiz.quiz_name
                ?.trim()
                .toLowerCase()
                .replace(/\s+/g, "-");

              return (
                <Col key={quiz.id} md={6} className="mb-4">
                  <Card className="join-now-card rounded-4 shadow-sm border-0 hover-shadow">
                    <Link
                      to={`/join-quiz/${quiz.id}/${quizNameSlug}`}
                      className="text-decoration-none bg-transparent"
                      onClick={() => handleJoinQuiz(quiz)}
                    >
                      <Card.Body className="d-flex flex-column gap-3 p-4 text-center">
                        <Card.Img
                          src={JoinQuizIcon}
                          alt="Join Quiz"
                          className="join-now-card-img p-3 rounded-4 mx-auto"
                          style={{ width: "100px", height: "100px" }}
                        />
                        <Card.Title as="h2" className="text-black fw-bold mb-0 fs-4">
                          {quiz.quiz_name}
                        </Card.Title>
                        <Button className="join-now-btn" variant="primary" size="lg">
                          Join Now
                        </Button>
                      </Card.Body>
                    </Link>
                  </Card>
                </Col>
              );
            })
          )}
        </Row>

        {/* ---------- USER RESULTS ---------- */}
        <Row className="pt-5">
          <Col sm={12}>
            <h3 className="fw-bold mb-4 text-success">🏆 Your Quiz Results</h3>
          </Col>

          {resultLoading ? (
            <div className="text-center py-5">
              <Spinner animation="border" variant="success" />
              <p className="mt-2 text-muted">Loading your results...</p>
            </div>
          ) : pastResults.length === 0 ? (
            <Col className="text-center text-muted">
              <p>You haven’t completed any quizzes yet.</p>
            </Col>
          ) : (
            pastResults.map((result) => (
              <Col key={result.quiz_user_id} md={6} className="mb-4">
                <Card className="result-card rounded-4 shadow-sm border-0">
                  <Card.Body className="p-4">
                    <div className="d-flex align-items-center mb-3">
                      <Card.Img
                        src={TrophyIcon}
                        alt="Result Icon"
                        style={{ width: "60px", height: "60px" }}
                        className="me-3"
                      />
                      <div>
                        <h5 className="fw-bold mb-0 text-capitalize">
                          {result.quiz_name}
                        </h5>
                        <small className="text-muted">
                          Score: {result.score}% | Correct: {result.correct_answers}/
                          {result.total_questions}
                        </small>
                      </div>
                    </div>

                    <div className="d-flex justify-content-between align-items-center mt-3">
                      <div>
                        <small className="text-muted">
                          Duration: {result.total_time}
                        </small>
                      </div>
                      <Link
                        to={`/result/${result.quiz_id}/${result.quiz_user_id}`}
                        className="btn btn-outline-success rounded-pill px-3"
                      >
                        View Result
                      </Link>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))
          )}
        </Row>
      </Container>
    </div>
  );
};

export default Home;
