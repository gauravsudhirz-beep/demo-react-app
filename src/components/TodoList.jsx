import { useState } from 'react'

function TodoList() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Set up Jenkins', done: false },
    { id: 2, text: 'Create a pipeline job', done: false },
    { id: 3, text: 'Watch the build go green', done: false },
  ])
  const [text, setText] = useState('')

  function addTodo(e) {
    e.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return
    setTodos((prev) => [
      ...prev,
      { id: Date.now(), text: trimmed, done: false },
    ])
    setText('')
  }

  function toggleTodo(id) {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    )
  }

  function removeTodo(id) {
    setTodos((prev) => prev.filter((t) => t.id !== id))
  }

  return (
    <div className="panel">
      <h2>Todos</h2>
      <form onSubmit={addTodo} className="todo-form">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a task..."
          aria-label="New todo text"
        />
        <button type="submit">Add</button>
      </form>
      <ul className="todo-list">
        {todos.map((todo) => (
          <li key={todo.id} className={todo.done ? 'done' : ''}>
            <label>
              <input
                type="checkbox"
                checked={todo.done}
                onChange={() => toggleTodo(todo.id)}
              />
              {todo.text}
            </label>
            <button
              className="remove-btn"
              aria-label={`Remove ${todo.text}`}
              onClick={() => removeTodo(todo.id)}
            >
              x
            </button>
          </li>
        ))}
      </ul>
      {todos.length === 0 && <p className="empty">No todos left. Nice.</p>}
    </div>
  )
}

export default TodoList
