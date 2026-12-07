
const TaskItem = ({task, onToggle, onDelete}) => {
  return (
    <li className={task.done ? 'item done' : 'item'}>
      <input type="checkbox" checked={task.done} onChange={()=>onToggle(task.id)} />
        <span>{task.title}</span>
        <button onClick={()=>onDelete(task.id)}>delete</button>
    </li>
  )
}

export default TaskItem