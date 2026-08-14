import { useState } from 'react'

function Counter() {
  const [count, setCount] = useState(0)

  return (
    <div className="panel">
      <h2>Counter</h2>
      <p className="count-display" data-testid="count-display">
        {count}
      </p>
      <div className="button-row">
        <button onClick={() => setCount((c) => c - 1)}>-</button>
        <button onClick={() => setCount(0)}>reset</button>
        <button onClick={() => setCount((c) => c + 1)}>+</button>
      </div>
    </div>
  )
}

export default Counter
