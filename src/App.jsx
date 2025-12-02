import React from "react";
import useLocalStorage from "./components/useLocalStorage";

const App = () => {
  const [name, setName] = useLocalStorage("username", "");
  const [number, setNumber] = useLocalStorage("number", 0);
  return (
    <div>
      <input
        type="text"
        placeholder="enter your name"
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="text"
        placeholder="enter your number"
        onChange={(e) => setNumber(e.target.value)}
      />
      <h2>hi {name}</h2>
      <h2>hi your age {number}</h2>
    </div>
  );
};

export default App;
