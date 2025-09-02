import { ChangeEvent, useState } from "react";

export const SearchComponent = () => {
  const [textInput, setTextInput] = useState("");

  const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
    setTextInput(e.target.value);
  };
  const resetHandler = () => {
    setTextInput("");
  };
  return (
    <div className="p-3 w-72">
      <div className="flex gap-2">
        <input
          className="border-gray-500 border rounded-md px-3 py-2 w-full"
          placeholder="search.."
          type="text"
          value={textInput}
          onChange={handleSearch}
        />
        <button
          onClick={resetHandler}
          className="bg-blue-500 text-white rounded-md px-5 cursor-pointer"
        >
          clear
        </button>
      </div>
      <h1>{textInput}</h1>
    </div>
  );
};
