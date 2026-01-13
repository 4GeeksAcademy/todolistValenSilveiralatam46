import { useState } from "react";

const TodoInput = ({ onAdd }) => {
  const [value, setValue] = useState("");

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      onAdd(value);
      setValue("");
    }
  };

  return (
    <input
      type="text"
      className="form-control todo-input"
      placeholder="Añadir tareas"
      value={value}
      onChange={(e) => setValue(e.target.value)}
      onKeyDown={handleKeyDown}
    />
  );
};

export default TodoInput;
