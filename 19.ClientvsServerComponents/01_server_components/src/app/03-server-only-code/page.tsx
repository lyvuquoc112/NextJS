import React from "react";
import { add, subtract } from "../../utils/index";

const ServerComponent = () => {
  const result = add(1, 2);
  const result2 = subtract(5, 3);
  console.log(result, result2);
  return <div>Server Component</div>;
};

export default ServerComponent;
