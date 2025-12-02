import { useReducer } from "react";

const App = () => {
  //const [currentState,dispatchMethodToUpdateState]= useReducer(reducerFun, initialState);
  function reducerFun(state, action) {
    switch (action.type) {
      case "increase":
        return { count: state.count + 1 };

      case "decrease":
        return { count: state.count - 1 };
      case "reset":
        return { count: state.count + action.payload };
      default:
        return { count: 100 };
    }
  }
  //like usestate- state is value to show in ui.
  //dispatch is fun to update the state value, which trigger the action type
  const [state, dispatch] = useReducer(reducerFun, { count: 0 });
  return (
    <div>
      <h1>{state.count}</h1>
      <button onClick={() => dispatch({ type: "increase" })}>+</button>
      <button onClick={() => dispatch({ type: "decrease" })}>-</button>
      <button onClick={(e) => dispatch({ type: "reset", payload: 10 })}>
        0
      </button>
    </div>
  );
};

export default App;
