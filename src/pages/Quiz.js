import React from "react";
import { Button, Col, Container, Form, Row } from "react-bootstrap";
import TrophyIcon from "../assests/images/svg/trophy-icon.svg";

const Quiz = () => {
  return (
    <div className="min-h-screen">
      <Container className="px-3 py-4">
        <Row className="mx-0">
          <Col className="d-flex justify-content-between align-items-center">
            <h2 className="fw-bold mb-4">Hi, username!</h2>
            {/* <div className="text-end">
            <p className="text-old-lavender mb-0 fs-14">Room Code</p>
            <p className="fw-bold fs-4">5I6ZME</p>
          </div> */}
          </Col>
        </Row>
        <Row className="mx-0">
          <Col sm={12} className="bg-white p-3 rounded-2 mb-4">
            <div className="d-flex justify-content-between mb-3">
              <h3 className="">Question 1</h3>
              <div className="fw-bold display-6 text-blue-violet">10s</div>
            </div>
            <h2 className="mb-3 fw-bold">Bhai bhai</h2>
            <div className="mb-4">
              <Form>
                <div className="option-btn position-relative mb-2">
                  <Form.Check
                    type={"radio"}
                    id={`option1`}
                    label={`Option 1`}
                    name="options"
                    className="ps-0"
                  />
                </div>
                <div className="option-btn position-relative mb-2">
                  <Form.Check
                    type={"radio"}
                    id={`option2`}
                    label={`Option 2`}
                    name="options"
                    className="ps-0"
                  />
                </div>
                <div className="option-btn position-relative mb-2">
                  <Form.Check
                    type={"radio"}
                    id={`option3`}
                    label={`Option 3`}
                    name="options"
                    className="ps-0"
                  />
                </div>
                <div className="option-btn position-relative mb-2">
                  <Form.Check
                    type={"radio"}
                    id={`option4`}
                    label={`Option 4`}
                    name="options"
                    className="ps-0"
                  />
                </div>
              </Form>
            </div>

            {/* <p className="text-old-lavender text-center">
            Answer submitted! Waiting for next question...
          </p> */}
            <div className="d-flex justify-content-between gap-3 mb-2">
              <Button className="prev-btn fw-bold">Prev</Button>
              <Button className="next-btn fw-bold">Next</Button>
            </div>
          </Col>
          <Col sm={12} className="bg-white p-3 rounded-2">
            <div className="d-flex align-items-center mb-3">
              <img src={TrophyIcon} alt="Trophy Icon" className="me-2" />
              <h3 className="mb-0">Leaderboard</h3>
            </div>
            <Row className="gap-3">
              <Col sm={12}>
                <div className="leaderboard-list-bg p-3 rounded-3 d-flex align-items-center gap-2">
                  <span className="leaderboard-list-icon d-flex justify-content-center align-items-center">
                    <img
                      src={TrophyIcon}
                      width={20}
                      height={20}
                      alt="Trophy Icaon"
                    />
                  </span>
                  <div className="">
                    <p className="mb-0 fw-bold">Username</p>
                    <p className="mb-0 fs-14 text-old-lavender">1 correct</p>
                  </div>
                  <div className="text-end ms-auto">
                    <p className="mb-0 fw-bold fs-4 text-blue-violet">10</p>
                    <p className="mb-0 fs-14 text-old-lavender">points</p>
                  </div>
                </div>
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Quiz;
