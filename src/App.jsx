import { useState, useEffect } from "react";
import "./App.css";

function App() {

  
  //it will store the input value in a state and initially it is an empty string
  const [taskInput, setTaskInput] = useState("");


  //it will store the tasks in a state and initially it is an empty array (array of objects)
  const [tasks, setTasks] = useState(() => {
  const savedTasks = localStorage.getItem("tasks");

  if (savedTasks) {
    return JSON.parse(savedTasks);
  }

  return [];
 });
  

  //tasks is a dependency of this effect
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);


  //a state to store the id of the task being currently edited
  const [editingId, setEditingId] = useState(null);

  //a state to store the text of the task being currently edited
  const [editText, setEditText] = useState("");

  //a filter state which has 3 values: all, completed, and active. Initially it is set to "all"
  const[filter,setFilter] = useState("all");

   let filteredTasks = tasks;

   if(filter === "completed")
   {
      filteredTasks = tasks.filter((task) => task.completed);
   }
   else if(filter === "active")
   {
      filteredTasks = tasks.filter((task) => !task.completed);
   }

  function addTask()
  {
      if(taskInput.trim() == "") {return; }

     const newTask = {
        id: Date.now(),
        title: taskInput,
        completed: false,
      };

      setTasks([...tasks, newTask]);
      setTaskInput("");

  }

  function toggleTask(id)
  {
      setTasks(
          tasks.map((task) => {
              if(task.id === id)
              {
                  return {...task, completed: !task.completed};
              }
              return task;
          })
      );
  }

  function deleteTask(id)
  {
      setTasks(tasks.filter((task) => task.id !== id));
  }

  function startEditing(id, title)
  {
      setEditingId(id);
      setEditText(title);
  }

  function saveEdit(id)
  {
    if(editText.trim() === "") {
      return;
    }

      setTasks(
          tasks.map((task) => {
              if(task.id === id)
              {
                  return {...task, title: editText};
              }
              return task;
          })
      );
      setEditingId(null);
      setEditText("");
  }

  function cancelEdit()
  {
      setEditingId(null);
      setEditText("");
  }


  function clearCompleted()
  {
      setTasks(tasks.filter((task) => !task.completed));
  }

  const completedTasks = tasks.filter((task) => task.completed).length;

  const remainingTasks = tasks.filter((task) => !task.completed).length;

  return (
    <div>
      <h1>Task Manager</h1>
      <div>
       <p>Total: {tasks.length}</p>
       <p>Completed: {completedTasks}</p>
       <p>Remaining: {remainingTasks}</p>
      </div>
      <input
        type="text"
        value={taskInput}
        onChange={(e) => setTaskInput(e.target.value)}
        onKeyDown={(e) => {  if (e.key === "Enter") {
       addTask();
    }
  }}

        placeholder="Enter a new task"
      />

      <button onClick={addTask}>Add Task</button>
      <div>
        <button onClick={() => setFilter("all")}>
         All
        </button>
        <button onClick={() => setFilter("active")}>
         Active
        </button>
       <button onClick={() => setFilter("completed")} >
          Completed
        </button>  
     </div>
     <button onClick={clearCompleted}> Clear Completed </button>
      <ul>
       {filteredTasks.map((task) => (
       <li key={task.id}>
      <input
        type="checkbox"
        checked={task.completed}
         onChange={() => toggleTask(task.id)}
       />

        {task.title}

       <button onClick={() => deleteTask(task.id)}>
         Delete
       </button>
       {editingId === task.id ? (
         <div>
           <input
             type="text"
             value={editText}
             onChange={(e) => setEditText(e.target.value)}
           />
           <button onClick={() => saveEdit(task.id)}>Save</button>
           <button onClick={cancelEdit}>Cancel</button>
         </div>
       ) : (
         <button onClick={() => startEditing(task.id, task.title)}>
           Edit
         </button>
       )}
     </li>
      ))}
     </ul>

    </div>
    
 
  );
}

export default App;