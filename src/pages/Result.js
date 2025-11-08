import React, { useEffect, useRef, useState } from "react";
import { Button, Card, Col, Container, Row, Spinner } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";
import axiosInstance from "../axios";
import TrophyIcon from "../assests/images/svg/trophy-icon.svg";
import { Toast } from "primereact/toast";

const Result = () => {
    const navigate = useNavigate();
    const { quiz_id, quiz_user_id } = useParams();
    const toast = useRef(null);

    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(true);

    // 🔹 Fetch result summary
    const fetchQuizResult = async () => {
        try {
            const res = await axiosInstance.get(`getQuizUserSummary/${quiz_user_id}`);
            if (res.data.status === 1) {
                setResult(res.data.data);
            } else {
                toast.current.show({
                    severity: "error",
                    summary: "Error",
                    detail: "Failed to fetch result summary",
                    life: 700,
                });
            }
        } catch (error) {
            console.error("❌ Error fetching result:", error);
            toast.current.show({
                severity: "error",
                summary: "Error",
                detail: "Failed to fetch result",
                life: 700,
            });

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (quiz_user_id) {
            fetchQuizResult();
        }
    }, [quiz_user_id]);

    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center min-vh-100">
                <Spinner animation="border" role="status" />
            </div>
        );
    }

    if (!result) {
        return (
            <div className="d-flex justify-content-center align-items-center min-vh-100 text-center">
                <p className="fs-4 text-danger">No result data found.</p>
            </div>
        );
    }

    return (
        <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light py-4">
            <Toast ref={toast} />
            <Container>
                <Row className="justify-content-center">
                    <Col md={8} lg={6}>
                        <Card className="shadow rounded-4 border-0 text-center">
                            <Card.Body className="p-4">
                                {/* Trophy Icon */}
                                <img
                                    src={TrophyIcon}
                                    alt="Trophy"
                                    className="w-25 mx-auto mb-3"
                                />

                                {/* Header */}
                                <h2 className="fw-bold text-primary mb-1">Quiz Completed!</h2>
                                <p className="text-muted mb-4">
                                    Great job, <span className="fw-semibold">{result.user_name}</span> 🎉
                                </p>

                                {/* Score Summary */}
                                <div className="d-flex justify-content-center mb-4">
                                    <div className="p-3 bg-success bg-opacity-10 rounded-3 text-success fw-bold fs-4">
                                        Score: {result.score}%
                                    </div>
                                </div>

                                {/* Details Table */}
                                <Row className="text-start justify-content-center">
                                    <Col sm={10}>
                                        <table className="table table-borderless">
                                            <tbody>
                                                <tr>
                                                    <td className="fw-semibold">Quiz Name:</td>
                                                    <td>{result.quiz_name}</td>
                                                </tr>
                                                <tr>
                                                    <td className="fw-semibold">Total Questions:</td>
                                                    <td>{result.total_questions}</td>
                                                </tr>
                                                <tr>
                                                    <td className="fw-semibold">Attempted:</td>
                                                    <td>{result.attempted_questions}</td>
                                                </tr>
                                                <tr>
                                                    <td className="fw-semibold">Correct Answers:</td>
                                                    <td>{result.correct_answers}</td>
                                                </tr>
                                                <tr>
                                                    <td className="fw-semibold">Start Time:</td>
                                                    <td>{result.start_time}</td>
                                                </tr>
                                                <tr>
                                                    <td className="fw-semibold">End Time:</td>
                                                    <td>{result.end_time}</td>
                                                </tr>
                                                <tr>
                                                    <td className="fw-semibold">Total Duration:</td>
                                                    <td>{result.total_time}</td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </Col>
                                </Row>

                                {/* Buttons */}
                                <div className="d-flex justify-content-center gap-3 mt-3">
                                    <Button
                                        variant="outline-primary"
                                        onClick={() => navigate(`/quiz/${quiz_id}`)}
                                    >
                                        Retake Quiz
                                    </Button>
                                    <Button variant="primary" onClick={() => navigate(`/quiz-app/${quiz_id}`)}>
                                        Back to Home
                                    </Button>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default Result;
