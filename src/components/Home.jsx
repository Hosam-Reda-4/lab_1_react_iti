import { useState } from "react";

export default function Home() {
  const [count, setCount] = useState(0);

  return (
    <section>
      <h2>Home Component</h2>
      <p>Counter Value: {count}</p>
      <button onClick={() => setCount(prev => prev + 1)}>Increment</button>
      <button onClick={() => setCount(prev => prev - 1)}>Decrement</button>
    </section>
  );
}
