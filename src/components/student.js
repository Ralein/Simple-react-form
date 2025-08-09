import React from "react";

function Emp() {
  const userName = "Ralein";
  return <Empwelcome name={userName} />;
}

function Empwelcome(props) {
  return <h1>Hello, {props.name}</h1>;
}

export default Emp;