import { useState } from 'react'
import TodoList from './components/TodoList'
import Counter from './components/Counter'
import BuildInfo from './components/BuildInfo'
import './App.css'

function App() {
  const [tab, setTab] = useState('todos')

  return (
    <div className="app">
      <header className="app-header">
        <h1>Jenkins React Playground</h1>
        <p className="subtitle">A tiny app for practicing CI/CD pipelines</p>
      </header>

      <nav className="tabs">
        <button
          className={tab === 'todos' ? 'active' : ''}
          onClick={() => setTab('todos')}
        >
          Todos
        </button>
        <button
          className={tab === 'counter' ? 'active' : ''}
          onClick={() => setTab('counter')}
        >
          Counter
        </button>
      </nav>

      <main>
        {tab === 'todos' ? <TodoList /> : <Counter />}
      </main>

      <BuildInfo />
    </div>
  )
}

export default App
