import React, { useState } from "react";

const InputPanel = ({ onSubmit }) => {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const values = input
      .split(",")
      .map((v) => v.trim())
      .filter((v) => v !== "")
      .map(Number);
    if (values.length > 0) onSubmit(values);
    setInput("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row justify-center items-center gap-2 my-4">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter numbers like 5,3,8,1"
        className="border-2 border-blue-400 rounded-lg p-2 w-72 text-center focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button
        type="submit"
        className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-4 py-2 rounded-lg"
      >
        Set Array
      </button>
    </form>
  );
};

export default InputPanel;
