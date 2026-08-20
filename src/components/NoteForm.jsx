import React, { useContext, useState } from "react";
import { MdAdd } from "react-icons/md";
import { GlobalContext } from "../context/GlobalState";

const NoteForm = () => {
  const { addNote } = useContext(GlobalContext);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  // handles
  const handleTitle = (e) => {
    setTitle(e.target.value);
  };
  const handleContent = (e) => {
    setContent(e.target.value);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if ((title && content).trim() === "") return;

    const newNotes = {
      id: Date.now().toFixed(1),
      title,
      content,
    };
    addNote(newNotes);

    setContent("");
    setTitle("");
  };
  return (
    <div className="bg-gray-100 p-3 rounded-2xl shadow border border-gray-400">
      <form onSubmit={onSubmit}>
        <h4 className="text-xl capitalize font-semibold">create a new notes</h4>
        <div className="flex flex-col mt-3 w-full">
          <input
            onChange={handleTitle}
            value={title}
            className="bg-white p-3 rounded-lg outline-0 border border-gray-400 my-3"
            type="text"
            placeholder="Note Title"
          />

          <textarea
            onChange={handleContent}
            value={content}
            className="bg-white p-3  rounded-lg outline-0 my-3 border border-gray-400"
            placeholder="write your notes..."
            rows={5}
          ></textarea>
        </div>
        <div className="flex justify-end">
          <button className="flex items-center bg-blue-500 p-2 rounded text-white capitalize text-lg cursor-pointer">
            <span className="text-2xl">
              <MdAdd />
            </span>
            add note
          </button>
        </div>
      </form>
    </div>
  );
};

export default NoteForm;
