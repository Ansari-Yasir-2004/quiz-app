// import React, { useEffect, useState } from "react";
// import { Button, Col, Container, Form, Row } from "react-bootstrap";
// import TrophyIcon from "../assests/images/svg/trophy-icon.svg";
// import axiosInstance from "../axios";
// import { useSelector } from "react-redux";

// const Quiz = () => {
//   const quizIdData = useSelector((state) => state.quizId);

//   const [question, setQuestion] = useState([]);

//   const getActiveQuizQuestionsByQuizId = (id) => {
//     axiosInstance.get(`getActiveQuizQuestionsByQuizId/1`)
//       .then(function (res) {
//         console.log(res);
//         setQuestion(res.data.data);
//       })
//       .catch(function (error) {
//         console.log(error);
//       });
//   };

//   useEffect(() => {
//     console.log("quizIdData ==>", quizIdData);
//     if (quizIdData) {
//     }
//     getActiveQuizQuestionsByQuizId(quizIdData);
//   }, [quizIdData]);

//   return (
//     <div className="min-h-screen">
//       <Container className="px-3 py-4">
//         <Row className="mx-0">
//           <Col className="d-flex justify-content-between align-items-center">
//             <h2 className="fw-bold mb-4">Hi, username!</h2>
//             {/* <div className="text-end">
//             <p className="text-old-lavender mb-0 fs-14">Room Code</p>
//             <p className="fw-bold fs-4">5I6ZME</p>
//           </div> */}
//           </Col>
//         </Row>
//         <Row className="mx-0">
//           {/* <Col sm={12} className="bg-white p-3 rounded-2 mb-4">
//             <div className="d-flex justify-content-between mb-3">
//               <h3 className="">Question 1</h3>
//               <div className="fw-bold display-6 text-blue-violet">10s</div>
//             </div>
//             <h2 className="mb-3 fw-bold">Bhai bhai</h2>
//             <div className="mb-4">
//               <Form>
//                 <div className="option-btn position-relative mb-2">
//                   <Form.Check
//                     type={"radio"}
//                     id={`option1`}
//                     label={`Option 1`}
//                     name="options"
//                     className="ps-0"
//                   />
//                 </div>
//                 <div className="option-btn position-relative mb-2">
//                   <Form.Check
//                     type={"radio"}
//                     id={`option2`}
//                     label={`Option 2`}
//                     name="options"
//                     className="ps-0"
//                   />
//                 </div>
//                 <div className="option-btn position-relative mb-2">
//                   <Form.Check
//                     type={"radio"}
//                     id={`option3`}
//                     label={`Option 3`}
//                     name="options"
//                     className="ps-0"
//                   />
//                 </div>
//                 <div className="option-btn position-relative mb-2">
//                   <Form.Check
//                     type={"radio"}
//                     id={`option4`}
//                     label={`Option 4`}
//                     name="options"
//                     className="ps-0"
//                   />
//                 </div>
//               </Form>
//             </div>
//             <div className="d-flex justify-content-between gap-3 mb-2">
//               <Button className="prev-btn fw-bold">Prev</Button>
//               <Button className="next-btn fw-bold">Next</Button>
//             </div>
//           </Col> */}

//           {
//   question && question.map((value, index) => {
//     return (
//       <Col key={index} sm={12} className="bg-white p-3 rounded-2 mb-4">
//         <h4 className="mb-3 fw-bold">Question {index + 1}</h4>
//         <h2 className="mb-3 fw-bold">{value?.question_text}</h2>

//         <Form>
//           <div className="option-btn position-relative mb-2">
//             <Form.Check
//               type="radio"
//               id={`option_a_${index}`}
//               label={value?.option_a}
//               name={`question_${index}`}
//               className="ps-0"
//             />
//           </div>
//           <div className="option-btn position-relative mb-2">
//             <Form.Check
//               type="radio"
//               id={`option_b_${index}`}
//               label={value?.option_b}
//               name={`question_${index}`}
//               className="ps-0"
//             />
//           </div>
//           <div className="option-btn position-relative mb-2">
//             <Form.Check
//               type="radio"
//               id={`option_c_${index}`}
//               label={value?.option_c}
//               name={`question_${index}`}
//               className="ps-0"
//             />
//           </div>
//           <div className="option-btn position-relative mb-2">
//             <Form.Check
//               type="radio"
//               id={`option_d_${index}`}
//               label={value?.option_d}
//               name={`question_${index}`}
//               className="ps-0"
//             />
//           </div>
//         </Form>
//       </Col>
//     );
//   })
// }



//           <Col sm={12} className="bg-white p-3 rounded-2">
//             <div className="d-flex align-items-center mb-3">
//               <img src={TrophyIcon} alt="Trophy Icon" className="me-2" />
//               <h3 className="mb-0">Leaderboard</h3>
//             </div>
//             <Row className="gap-3">
//               <Col sm={12}>
//                 <div className="leaderboard-list-bg p-3 rounded-3 d-flex align-items-center gap-2">
//                   <span className="leaderboard-list-icon d-flex justify-content-center align-items-center">
//                     <img
//                       src={TrophyIcon}
//                       width={20}
//                       height={20}
//                       alt="Trophy Icaon"
//                     />
//                   </span>
//                   <div className="">
//                     <p className="mb-0 fw-bold">Username</p>
//                     <p className="mb-0 fs-14 text-old-lavender">1 correct</p>
//                   </div>
//                   <div className="text-end ms-auto">
//                     <p className="mb-0 fw-bold fs-4 text-blue-violet">10</p>
//                     <p className="mb-0 fs-14 text-old-lavender">points</p>
//                   </div>
//                 </div>
//               </Col>
//             </Row>
//           </Col>
//         </Row>
//       </Container>
//     </div>
//   );
// };

// export default Quiz;






import React, { useEffect, useState } from "react";
import { Button, Col, Container, Form, Row } from "react-bootstrap";
import TrophyIcon from "../assests/images/svg/trophy-icon.svg";
import axiosInstance from "../axios";
import { useSelector } from "react-redux";

const Quiz = () => {
  const quizIdData = useSelector((state) => state.quizId);
  const username = useSelector((state) => state.username);

  const [questions, setQuestions] = useState([]);
  const [selectedAnswers, setSelectedAnswers] = useState({});

  // Fetch questions
  const getActiveQuizQuestionsByQuizId = (id) => {
    axiosInstance
      .get(`getActiveQuizQuestionsByQuizId/1`)
      .then((res) => {
        console.log("Questions response:", res.data);
        setQuestions(res.data.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  useEffect(() => {
    if (quizIdData) {
    }
    getActiveQuizQuestionsByQuizId(quizIdData);
  }, [quizIdData]);

  // Handle option select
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

  // Submit Answers
  const handleSubmit = async () => {
    const answersArray = Object.values(selectedAnswers);

    if (answersArray.length !== questions.length) {
      alert("Please answer all questions before submitting.");
      return;
    }

    const payload = {
      quiz_user_id: 9, // Replace with dynamic user ID if available
      answers: answersArray,
    };

    console.log("Submitting payload:", payload);

    try {
      const res = await axiosInstance.post(`submitQuizAnswers`, payload);
      console.log("Submit Response:", res.data);
      alert("Answers submitted successfully!");
    } catch (error) {
      console.error("Submit Error:", error);
      alert("Something went wrong while submitting!");
    }
  };

  return (
    <div className="min-h-screen">
      <Container className="px-3 py-4">
        <Row className="mx-0">
          <Col className="d-flex justify-content-between align-items-center">
            <h2 className="fw-bold mb-4">Hi, {username || "User"}!</h2>
          </Col>
        </Row>

        <Row className="mx-0">
          {questions &&
            questions.map((value, index) => {
              return (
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
                              value.correct_option // Assuming API gives correct_option, else remove it
                            )
                          }
                          className="ps-0"
                        />
                      </div>
                    ))}
                  </Form>
                </Col>
              );
            })}

          {/* Submit Button */}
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

          {/* Leaderboard Section */}
          <Col sm={12} className="bg-white p-3 rounded-2 mt-4">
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
                      alt="Trophy Icon"
                    />
                  </span>
                  <div>
                    <p className="mb-0 fw-bold">{username || "Username"}</p>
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
