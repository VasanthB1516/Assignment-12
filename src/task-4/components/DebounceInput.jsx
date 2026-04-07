import { useState, useRef } from "react";
import { debounce } from "../utils/helpers";

export default function DebounceInput() {
  const [inputValue, setInputValue] = useState("");

  const logValue = useRef(
    debounce((value) => {
      console.log(value);
    }, 500),
  ).current;

  const handleInputChange = (e) => {
    const value = e.target.value;
    setInputValue(value);
    logValue(value);
  };

  return (
    <div>
      <h2>Part 1: Debounce Input</h2>
      <input
        type="text"
        value={inputValue}
        onChange={handleInputChange}
        placeholder="Type something..."
      />
    </div>
  );
}
