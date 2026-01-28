import { useState } from "react";

interface iCounterProps {
  initialCount?: number
}

export function Counter({ initialCount = 0 }: iCounterProps) {
  const [count, setCount] = useState(initialCount);

  return <>
    <span>{`Counter: ${count}`}</span>
    <button onClick={() => setCount(c => c + 1)}>Increment</button>
    <button onClick={() => setCount(c => c - 1)}>Decrement</button>
    <button onClick={() => setCount(0)}>Reset</button>
  </>
}
