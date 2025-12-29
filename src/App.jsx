import { useTasks } from "./hooks/useTasks";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import "./styles/app.css";

function App() {
  const {
    tasks,
    addTask,
    toggleTask,
    removeTask
  } = useTasks();

  return (
    <div className="container">
      <h1>Gerenciador de Tarefas</h1>

      <TaskForm onAddTask={addTask} />

      <TaskList
        tasks={tasks}
        onToggleTask={toggleTask}
        onRemoveTask={removeTask}
      />
    </div>
  );
}

export default App;