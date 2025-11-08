// src/redux/actions.js
export const addUsername = (name) => ({
  type: "ADD_USERNAME",
  payload: name,
});

export const addQuizId = (id) => ({
  type: "ADD_QUIZ_ID",
  payload: id,
});

export const addQuizUserId = (id) => ({
  type: "ADD_QUIZ_USER_ID",
  payload: id,
});

export const clearStore = () => {
  return {
    type: "CLEAR_STORE",
  };
};