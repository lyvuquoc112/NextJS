import React from "react";

const Comments = async () => {
  await new Promise((resolve) =>
    setTimeout(() => resolve("Content is currently loading..."), 4000),
  );

  return <div className="border p-40 w-120">Comments</div>;
};

export default Comments;
