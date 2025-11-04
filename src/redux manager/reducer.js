const initialState = {
  username: null,
  quizId: null,
};

const myReducer = (state = initialState, action) => {
  switch (action.type) {
    case "ADD_USERNAME":
      return {
        ...state,
        username: action.payload,
      };
    case "ADD_QUIZ_ID":
      return {
        ...state,
        quizId: action.payload,
      };
    default:
      return state;
  }
};

export default myReducer;
