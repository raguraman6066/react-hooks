import { useCallback, useState } from "react";
import "./App.css";
import Header from "./components/Header";

function UseCallbackDemo() {
  const [count, setCount] = useState(0);
  //when rerender the component, fun is same dont create,it uses cache fun
  const newFun = useCallback(() => {}, []);
  return (
    <>
      {/* every rerender of count we passing newfun as new one*/}
      <Header newFun={newFun} />
      <h1>{count}</h1>
      <button onClick={() => setCount(count + 1)}>click here</button>
    </>
  );
}

export default App;
