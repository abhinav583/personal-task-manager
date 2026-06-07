function TaskList({ tasks, onDelete, onToggle }) {
  return (
    <div>
      <h2>My Tasks</h2>

      {tasks.length === 0 ? (
        <p>
  🎉 No Tasks Found
</p>
      ) : (
        tasks.map((task) => (
        <div
  key={task.id}
  className="task-card"
>
           <h3
  style={{
    textDecoration:
      task.completed
        ? "line-through"
        : "none"
  }}
>
  {task.title}
</h3>

            <p>{task.description}</p>

           {task.dueDate && (
  <p>
    Due Date: {task.dueDate}
  </p>
)}

            <p>
  Status:
  {" "}
  {task.completed
    ? "Completed"
    : "Active"}
</p>

<button
  style={{
    margin: "5px",
    padding: "8px"
  }}
  onClick={() => onToggle(task)}
>
  {task.completed
    ? "Mark Active"
    : "Mark Complete"}
</button>

<br />
<br />

            <button
  style={{
    margin: "5px",
    padding: "8px"
  }}
  onClick={() => onToggle(task)}
>
              Delete
            </button>

          </div>
        ))
      )}
    </div>
  );
}

export default TaskList;