export default function TodoItem({ text, done = false }) {
  return (
    <li className="task-item">
      <span className="task-text">{text}</span>
      <span>{done ? "True" : "False"}</span>
    </li>
  );
}
