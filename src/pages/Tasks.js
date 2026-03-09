import { useState } from "react";
import Navbar from "../components/Navbar";

function Tasks() {

  const [task,setTask]=useState("")
  const [tasks,setTasks]=useState([])

  const addTask=()=>{
    setTasks([...tasks,task])
    setTask("")
  }

  return(
    <div>

      <Navbar/>

      <div className="container mt-4">

      <h2>Task Manager</h2>

      <div className="input-group mb-3">

      <input
      className="form-control"
      value={task}
      onChange={(e)=>setTask(e.target.value)}
      />

      <button
      className="btn btn-primary"
      onClick={addTask}
      >
      Add Task
      </button>

      </div>

      <ul className="list-group">

      {tasks.map((t,i)=>(
        <li key={i} className="list-group-item">
        {t}
        </li>
      ))}

      </ul>

      </div>

    </div>
  )
}

export default Tasks