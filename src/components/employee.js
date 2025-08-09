import React from "react";
import { useState } from "react";

function Employee() {
  const [name] = useState("Ralein");
  return <h1>{name}</h1>;
}

export default Employee; 