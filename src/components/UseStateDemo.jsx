import { useState } from "react";
import "./App.css";

function UseStateDemo() {
  const [color, changeColor] = useState(true);

  return (
    <>
      <h1>My favorite color is {color ? "Red" : "Blue"}!</h1>
      <button onClick={() => changeColor((prev) => !prev)}>Change color</button>
    </>
  );
}

export default App;
