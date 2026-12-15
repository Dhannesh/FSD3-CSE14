import { useState } from "react";

const StateTest = () => {
  const [count, setCount] = useState(0);
  const increment = () => {
    setCount(count + 1);
  };
  const decrement = () => {
    if (count == 0) return;
    setCount(count - 1);
  };
  return (
    <div>
      <h2>{count}</h2>
      <button onClick={()=>setCount(count+1)}>+</button>
      <button onClick={decrement}>-</button>
    </div>
  );
};
export default StateTest;
