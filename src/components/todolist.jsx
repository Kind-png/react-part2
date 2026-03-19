import TodoItem from "./TodoItem";

const initialTasks = [
  { id: 1, text: "Task 1", done: true },
  { id: 2, text: "Task 2", done: false },
  { id: 3, text: "Task 3", done: false },
];

export default function TodoList() {
  return (
    <ul className="task-list">
      {initialTasks.map((task) => (
        <TodoItem
          key={task.id}
          text={task.text}
          done={task.done}
        />
      ))}
    </ul>
  );
}
