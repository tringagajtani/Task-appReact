export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div className="task-item">
      <input
        type="checkbox"
        checked={task.done}
        onChange={() => onToggle(task)}
      />
      <span className={task.done ? "task-title done" : "task-title"}>
        {task.title}
      </span>
      <button onClick={() => onDelete(task.id)}>Delete</button>
    </div>
  );
}