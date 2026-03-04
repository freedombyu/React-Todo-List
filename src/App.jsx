import { useState } from 'react'
import TodoInput from './components/TodoInput'
import TodoFilter from './components/TodoFilter'
import TodoList from './components/TodoList'
import TodoFooter from './components/TodoFooter'


const FILTERS = ['All', 'Active', 'Completed']

export default function App() {
  const [todos, setTodos] = useState([])
  const [filter, setFilter] = useState('All')

  function addTodo(text) {
    if (!text.trim()) return
    setTodos([...todos, { id: Date.now(), text, completed: false }])
  }

  function toggleTodo(id) {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  function deleteTodo(id) {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  function clearCompleted() {
    setTodos(todos.filter(todo => !todo.completed))
  }

  const filteredTodos = todos.filter(todo => {
    if (filter === 'Active') return !todo.completed
    if (filter === 'Completed') return todo.completed
    return true
  })

  const activeCount = todos.filter(t => !t.completed).length

  return (
    <div className="app">
      <div className="header">
        <h1>Todo List</h1>
      </div>

      <TodoInput onAdd={addTodo} />
      <TodoFilter filters={FILTERS} current={filter} onChange={setFilter} />
      <TodoList todos={filteredTodos} onToggle={toggleTodo} onDelete={deleteTodo} />
      <TodoFooter activeCount={activeCount} onClearCompleted={clearCompleted} />
    </div>
  )
}