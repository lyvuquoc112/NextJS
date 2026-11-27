import { redirect } from "next/navigation";
import React from "react";

const NonExisting = () => {
  redirect("/not-found");
  return <div>NonExisting</div>;
};

export default NonExisting;
