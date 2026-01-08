import React, { useState } from "react";
import "./to-do.css";

const ToDo = () => {
  const [inputValue, setInputValue] = useState("");
  const [task, setTask] = useState([]);

  const handleInputChange = (val) => {
    setInputValue(val);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!inputValue) return;

    if (task.includes(inputValue)) {
      setInputValue("");
      return;
    }

    setTask((prev) => [...prev, inputValue]);
    setInputValue("");
  };

  const handleDelete = (index) => {
    setTask(task.filter((_, i) => i !== index));
};

  const handleCheck = (index) => {
    const updated = [...task];
    updated[index] = `✅ ${updated[index]}`;
    setTask(updated);
};

  return (
    <>
      <section className="todo-container">
        <header>
          <h1 className="todo-heading">Enter Your To Do Task Here</h1>
        </header>

        <section className="form">
          <form onSubmit={handleFormSubmit}>
            <div>
              <input
                type="text"
                className="todo-input"
                value={inputValue}
                onChange={(e) => handleInputChange(e.target.value)}
                autoComplete="off"
                placeholder="Write a task..."
              />
            </div>
            <div>
              <button className="todo-btn" type="submit">
                Add Task
              </button>
            </div>
          </form>
        </section>

        <section className="ul-container">
          <ul>
            {task.map((curTask, index) => {
              return (
                <li key={index} className="todo-item">
                  <span>{curTask}</span>
                  <button className="check-btn" onClick={() => handleCheck(index)}>✔ Checked</button>
                  <button className="delete-btn" onClick={() => handleDelete(index)}>✖ Delete</button>
                </li>
              );
            })}
          </ul>
        </section>
      </section>
    </>
  );
};

export default ToDo;