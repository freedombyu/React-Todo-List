export default function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <button className="checkbox" onClick={() => onToggle(todo.id)}>
        {todo.completed && '✓'}
      </button>
      <span className="todo-text">{todo.text}</span>
      <button className="btn-delete" onClick={() => onDelete(todo.id)}>Delete</button>
    </li>
  )
}