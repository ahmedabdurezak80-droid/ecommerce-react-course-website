import { useState } from "react";
//import ListFood from "./List";

function ToDoList() {
      const [tasks, setTasks] = useState([]);
      const [newTask, setNewTasks] = useState("");

      function handleInputChange(event) {
            setNewTasks(event.target.value);
            
      }

      function handleAddTask() {
            if(newTask.trim() !== "") {
            setTasks(t => [...t, newTask]);
            setNewTasks("");
      }
}

      function handleRemove(index) {
            const update = tasks.filter((_, i) => (i !== index));
            setTasks(update);
      }
            return (
                  <div>
                        <h1>To Do List App</h1> 
                        <input type="text" placeholder="Enter Task" id="input-id" onChange={handleInputChange}/>
                        <button onClick={handleAddTask }>Add Task</button>
                        <ol>
                              {tasks.map((task, index) => <li key={index} onClick={() => handleRemove(index)}>
                                                      {task}
                                                  </li>)}
                        </ol>
                  </div>
            )
}

export default ToDoList;