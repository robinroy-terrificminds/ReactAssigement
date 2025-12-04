import { useState } from "react";

function TodoList() {
  const [task, setTask] = useState();      
  const [tasks, setTasks] = useState([]);     

  // Add//
  function addTask() {
    if (task === "") return;
    setTasks([...tasks, task]);
    setTask("");
  }

  // Delete //
  function deleteTask(remove) {
    const newTasks = [];
    for (let i = 0; i < tasks.length; i++) {
      if (i !== remove) {
        newTasks.push(tasks[i]);
      }
    }
    setTasks(newTasks);
  }

  return (
    <div>
      <h2>Todo List</h2>

      <input 
        type="text" 
        value={task} 
        onChange={function(e) { setTask(e.target.value); }} 
        placeholder="Enter task"
      />
      <button onClick={addTask}>Add</button>

      <ul>
        {tasks.map(function(t, i) {
          return (
            <li key={i}>
              {t} 
              <button onClick={function() { deleteTask(i); }}>Delete</button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default TodoList;
