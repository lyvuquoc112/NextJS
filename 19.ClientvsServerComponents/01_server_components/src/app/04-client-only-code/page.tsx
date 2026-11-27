"use client";

import React from "react";
import { add, subtract } from "@/utils/index1";
const ClientComponent = () => {
  const result = add(1, 2);
  const result2 = subtract(5, 3);
  console.log(result, result2);
  return <div>ClientComponent</div>;
};

export default ClientComponent;
