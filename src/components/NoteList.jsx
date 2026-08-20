import React, { useContext } from "react";
import { GlobalContext } from "../context/GlobalState";
import { MdDelete } from "react-icons/md";

const NoteList = () => {
  const { notes, deleteNote } = useContext(GlobalContext);
  return (
    <div>
      <h3>my notes</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 ">
        {notes.length === 0 ? (
          <p>no notes avialable</p>
        ) : (
          notes.map((note) => (
            <div
              key={note.id}
              className="bg-gray-50 m-2 p-2 rounded-2xl shadow border border-gray-500"
            >
              <p className="font-bold">{note.title}</p>
              <div>{note.content}</div>
              <button
                onClick={() => deleteNote(note.id)}
                className="mt-2 bg-red-500 text-xl text-white rounded py-1 px-3 cursor-pointer"
              >
                <MdDelete />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default NoteList;
