import { updateLocalStorage } from "../utils/localStorageUtils";

export const taskReducer = (state, action) => {
  let updatedtasks;
  switch (action.type) {
    case "ADD":
      updatedtasks = [...state, action.payload];
      break;
    case "REMOVE":
      updatedtasks = state.filter((task) => task.id !== action.payload);
      break;
    case "UPDATE":
      updatedtasks = state.map((task) =>
        task.id === action.payload.id
          ? {
              ...task,
              text: action.payload.updatedText,
              priority: action.payload.updatedPriority,
            }
          : task,
      );
      break;
    case "TOGGLE_DONE":
      updatedtasks = state.map((task) =>
        task.id === action.payload ? { ...task, done: !task.done } : task,
      );
      break;
    case "SORT":
      updatedtasks = [...state].sort((a, b) => a.priority - b.priority);
      break;
    default:
      updatedtasks = state;
  }
  updateLocalStorage(updatedtasks);
  return updatedtasks;
};
