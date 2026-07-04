import TaskItem from "./TaskItem";

export default function TaskList({ tasks, deleteTask }) {
  return (
    <div>
      <h2>Mes tâches</h2>

      {tasks.length === 0 ? (
        <p>Aucune tâche</p>
      ) : (
        tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            deleteTask={deleteTask}
          />
        ))
      )}
    </div>
  );
}