export default function TaskItem({ task, deleteTask }) {
  return (
    <div>
      📌 {task.text}
      <button onClick={() => deleteTask(task.id)}>X</button>
    </div>
  );
}