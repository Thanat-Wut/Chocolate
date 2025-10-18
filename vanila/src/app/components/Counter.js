'use client';
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0)
  return (
        <div>
          <p>Counter: {count}</p>
          <button type="button" onClick={() => setCount(count + 1)}>Increment</button>
          <button type="button" onClick={() => setCount(count - 1)}>Decrease</button>
          <button type="button" onClick={() => setCount(0)}>Reset</button>
        </div>
  );  
}
export default Counter;