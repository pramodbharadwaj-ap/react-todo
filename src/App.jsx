import React, { useState, useEffect } from "react";

// This component displays a single task item
function TodoItem({ task, index, removeTask }) {
  return (
    <div className="flex justify-between items-center bg-white shadow-md rounded-lg px-4 py-3 mb-3 transition hover:bg-gray-100">
      <span className="text-gray-800">{task}</span>
      <button
        // Calls removeTask function passed down via props (this is part of prop drilling)
        onClick={() => removeTask(index)}
        className="text-red-500 hover:text-red-700 font-medium"
      >
        Delete
      </button>
    </div>
  );
}

// This component receives the full list of tasks and displays each one
function TodoList({ tasks, removeTask }) {
  return (
    <div className="mt-4">
      {tasks.length === 0 ? (
        // Show a message if there are no tasks
        <p className="text-gray-500 text-center italic">No tasks yet. Add some!</p>
      ) : (
        // Map over tasks and render each as a TodoItem
        tasks.map((task, index) => (
          <TodoItem
            key={index}
            task={task}
            index={index}
            removeTask={removeTask} // Passed down — this is prop drilling
          />
        ))
      )}
    </div>
  );
}

function TodoApp() {
  // State variable to hold input text
  const [task, setTask] = useState("");

  // State variable to hold the list of tasks
  const [tasks, setTasks] = useState([]);

  // useEffect to load tasks from localStorage when the component first mounts
  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks"));
    if (savedTasks) {
      setTasks(savedTasks); // Restore tasks from localStorage
    }
  }, []);

  // useEffect to update localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Function to add a task
  const addTask = () => {
    if (task.trim() !== "") {
      // Use spread operator to create new array with added task
      setTasks([...tasks, task]);
      setTask(""); // Clear input
    }
  };

  // Function to remove a task by index
  const removeTask = (index) => {
    const updatedTasks = [...tasks];
    updatedTasks.splice(index, 1); // Remove 1 item at the given index
    setTasks(updatedTasks); // Update the state
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-indigo-200 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6">
        <h1 className="text-3xl font-bold text-center text-indigo-700 mb-6">
          🌟 To-Do List
        </h1>

        {/* Input and Add Button */}
        <div className="flex items-center mb-4">
          <input
            value={task}
            onChange={(e) => setTask(e.target.value)} // Update input state
            type="text"
            placeholder="Enter a tasks"
            className="w-full p-3 border border-gray-300 rounded-l-md"
          />
          <button
            onClick={addTask} // Add new task on click
            className="bg-indigo-600 text-white px-5 py-3 rounded-r-md hover:bg-indigo-700 transition"
          >
            Add
          </button>
        </div>

        {/* Render the task list */}
        <TodoList tasks={tasks} removeTask={removeTask} />
        {/* removeTask is passed from TodoApp → TodoList → TodoItem = Prop Drilling */}
      </div>
    </div>
  );
}

export default TodoApp;
