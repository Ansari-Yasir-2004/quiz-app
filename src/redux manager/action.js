export const addUsername = (name) => {
  return {
    type: "ADD_USERNAME",
    payload: name,
  };
};

export const addQuizId = (id) => {
  return {
    type: "ADD_QUIZ_ID",
    payload: id,
  };
};
