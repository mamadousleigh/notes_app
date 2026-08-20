import React from "react";
import { GlobalProvider } from "./context/GlobalState";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";

const App = () => {
  return (
    <div className="flex flex-col items-center bg-gray-200 min-h-screen px-6 py-7 w-full">
      <GlobalProvider>
        <div className="bg-gray-300 p-3 w-full max-w-5xl rounded-2xl shadow border border-gray-500">
          <h1 className="text-2xl uppercase mb-1 font-bold">notes app</h1>
          <NoteForm />
          <NoteList />
        </div>
      </GlobalProvider>
    </div>
  );
};

export default App;
