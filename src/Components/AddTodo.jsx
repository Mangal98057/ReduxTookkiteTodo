import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../Features/Todo/TodoSlice";

function AddTodo() {
  const [input, setInput] = useState("");
  const dispatch = useDispatch();

  const addTodoHandler = (e) => {
    e.preventDefault();

    if (!input.trim()) return;

    dispatch(addTodo(input));
    setInput("");
  };

  return (
    <div className="w-full max-w-xl mx-auto">
      <form
        onSubmit={addTodoHandler}
        className="flex items-center gap-3 mt-10 bg-zinc-900 p-4 rounded-xl shadow-lg"
      >
        <input
          type="text"
          placeholder="Enter a todo..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="grow bg-zinc-800 text-white placeholder-gray-400 
          border border-zinc-700 rounded-lg px-4 py-2 
          focus:outline-none focus:ring-2 focus:ring-indigo-500 
          transition duration-200"
        />

        <button
          type="submit"
          className="bg-indigo-500 hover:bg-indigo-600 
          text-white font-medium px-6 py-2 
          rounded-lg shadow-md 
          transition duration-200 active:scale-95"
        >
          Add
        </button>
      </form>
    </div>
  );
}

export default AddTodo;