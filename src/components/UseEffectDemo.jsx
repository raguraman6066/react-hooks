import { useEffect, useState } from "react";
import "./App.css";

function UseEffectDemo() {
  const [counter, setCounter] = useState(0);
  useEffect(() => {
    setTimeout(() => {
      setCounter((counter) => counter + 1);
    }, 1000);
  });
  return (
    <>
      <h1>Counter {counter}</h1>
    </>
  );
}

export default App;
