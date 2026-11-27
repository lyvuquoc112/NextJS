"use client";
import React from "react";
import { useRouter } from "next/navigation";

const page1 = () => {
  const router = useRouter();
  const goToPageTwo = () => {
    router.push("/challenge/pagetwo");
  };

  return (
    <div>
      <h1>Welcome To Page 1</h1>
      <button onClick={goToPageTwo}>Go To Page 2</button>
    </div>
  );
};

export default page1;
