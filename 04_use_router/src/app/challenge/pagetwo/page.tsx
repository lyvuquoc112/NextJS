"use client";

import React from "react";
import { useRouter } from "next/navigation";
const page2 = () => {
  const router = useRouter();

  return (
    <div>
      <h1>Welcome to page 2</h1>
      <p>This is the content of page 2.</p>
      <button onClick={() => router.back()}>Back to page 1</button>
    </div>
  );
};

export default page2;
