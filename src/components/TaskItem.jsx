function TaskItem({ task, onToggleTask, onRemoveTask }) {
  if (!task) return null;

  return (
    <li className={task.completed ? "completed" : ""}>
      <span>{task.title}</span>

      <div>
        <button onClick={() => onToggleTask(task.id)}>
          {task.completed ? "Reabrir" : "Concluir"}
        </button>

        <button onClick={() => onRemoveTask(task.id)}>
          Excluir
        </button>
      </div>
    </li>
  );
}

export default TaskItem;