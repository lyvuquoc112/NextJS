import React from "react";

const TodoComponent = async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");
  const data = await response.json();
  console.log(data);

  return (
    <div>
      <h1>{data.title}</h1>
      <p>{data.completed ? "Completed" : "Not completed"}</p>
    </div>
  );
};

export default TodoComponent;
