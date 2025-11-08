// src/redux/reducer.js
const initialState = {
  username: null,
  quizId: null,
  quizUserId: null,
};

const myReducer = (state = initialState, action) => {
  switch (action.type) {
    case "ADD_USERNAME":
      return { ...state, username: action.payload };
    case "ADD_QUIZ_USER_ID":
      return { ...state, quizUserId: action.payload };
    case "ADD_QUIZ_ID":
      return { ...state, quizId: action.payload };
    case "CLEAR_STORE":
      return initialState; // 👈 store reset
    default:
      return state;
  }
};


export default myReducer;
