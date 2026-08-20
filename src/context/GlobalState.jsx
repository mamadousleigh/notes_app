import { createContext, Children, useReducer, useEffect } from "react";
import AppReducer from "./AppReducer";

const initialNotes = {
  notes: JSON.parse(localStorage.getItem("notes")) || [],
};

export const GlobalContext = createContext(initialNotes);

// privider component

export const GlobalProvider = ({ children }) => {
  const [state, dispatch] = useReducer(AppReducer, initialNotes);

  // acrion states
  const deleteNote = (id) => {
    dispatch({
      type: "DELETE_NOTE",
      payload: id,
    });
  };
  const addNote = (notes) => {
    dispatch({
      type: "ADD_NOTE",
      payload: notes,
    });
  };

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(state.notes));
  }, [state.notes]);
  return (
    <GlobalContext.Provider value={{ notes: state.notes, deleteNote, addNote }}>
      {children}
    </GlobalContext.Provider>
  );
};
