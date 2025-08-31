import { useState } from "react";
import "./Counter.css";  

const Counter = () => {
  const [count, setCount] = useState(0);
  const title = "Contador de Shirley";

const handleCount = (operador) => {
  if (operador === "-") {
    setCount(count > 0 ? count - 1 : 0);
  } else if (operador === "+") {
    setCount(count + 1);
  }
};


  return (
    <div className="container">
      <h1>{title.toUpperCase()}</h1>
      <div className="counter-buttons">
        <button onClick={() => handleCount("-")}>-</button>
        <p>{count}</p>
        <button onClick={() => handleCount("+")}>+</button>
      </div>
    </div>
  );
};

export default Counter;
