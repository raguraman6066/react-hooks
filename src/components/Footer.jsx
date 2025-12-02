import React, { useContext } from "react";
import { PhoneContext } from "../context/AddContext";

const Footer = () => {
  const number = useContext(PhoneContext);
  return <div>Footer {number}</div>;
};

export default Footer;
