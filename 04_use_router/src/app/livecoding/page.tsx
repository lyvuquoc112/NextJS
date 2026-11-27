"use client";
import React from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const Home = () => {
  const router = useRouter();

  const navigate = (path: string) => {
    router.push(`${path}`);
  };

  return (
    <div>
      <button onClick={() => navigate("livecoding/login")}>
        Go to the Login Page
      </button>
      <br />

      <Link href="/livecoding/colors">Go to the Colors Page</Link>
    </div>
  );
};

export default Home;
