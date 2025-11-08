// src/redux/store.js
import { createStore } from "redux";
import reducer from "./reducer";
import { loadState, saveState } from "../localStorage";

const persistedState = loadState();

export const store = createStore(
  reducer,
  persistedState,
  window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
);

// ✅ Automatically save Redux state changes to localStorage
store.subscribe(() => {
  saveState(store.getState());
});
