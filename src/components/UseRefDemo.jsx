import { useEffect, useRef, useState } from "react";
import "./App.css";

function UseRefDemo() {
  const [value, setValue] = useState(0);

  console.log("component rendering"); //it prints when we use the useState
  const count = useRef(0); //when value update in useRef it will not rerender the component
  console.log(count);

  useEffect(() => {
    count.current = count.current + 1;
  });
  //dom
  const inputRef = useRef();
  return (
    <>
      <button onClick={() => setValue((prev) => prev - 1)}>Decrease</button>
      <h2>{value}</h2>
      <button onClick={() => setValue((prev) => prev + 1)}>Increase</button>
      <h3>render count {count.current}</h3>
      <input type="text" ref={inputRef} />
      <button
        onClick={() => {
          console.log(inputRef.current.value);
          inputRef.current.style.background = "pink";
        }}
      >
        click here
      </button>
    </>
  );
}

export default App;
