import { createContext } from "react";

export const PhoneContext = createContext();

//fun is return context provider component
const ContextProvider = (props) => {
  const phone = "+13-345345645";
  return (
    <PhoneContext.Provider value={phone}>
      {props.children}
    </PhoneContext.Provider>
  );
};

export default ContextProvider;
