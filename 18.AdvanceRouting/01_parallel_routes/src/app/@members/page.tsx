import Link from "next/link";
import React from "react";

const Members = () => {
  // if (2 < 5) {
  //   throw new Error("Error in Members");
  // }
  return (
    <div className="border p-40 w-120">
      <h1>Members</h1>
      <Link href="/salaries">View Salaries</Link>
    </div>
  );
};

export default Members;
