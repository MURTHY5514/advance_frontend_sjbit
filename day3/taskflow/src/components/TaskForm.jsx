import { useState } from "react"

const TaskForm = ({addForm}) => {
   const[task, setTask] = useState("");
   const[error, setError] = useState("");
   const handleSubmit = (e)=>{
        e.preventDefault(); // prevent reload
        const title = task.trim();
        if(title === ""){
            setError("Task title is required");
            return;
        }
        if(title.length <3){
            setError("Min 3 characters required");
            return;
        }
        setTask("");
        addForm(task);
        setError("")
   }
  return (
    <form onSubmit={(e)=>handleSubmit(e)} className="form">
        <input type="text" placeholder="New Task..." value={task} 
        onChange={(e)=>setTask(e.target.value)}/>
        <button type="submit">add</button>
        {error && <p className="error">{error}</p> }
    </form>
  )
}

export default TaskForm