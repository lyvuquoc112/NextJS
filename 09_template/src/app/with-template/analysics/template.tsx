"use client";
import Link from "next/link";
import React, { useState } from "react";

const Template = ({children}:{children:React.ReactNode}) => {
  const [name, setName] = useState("");

  return (
    <div className="m-10">
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="border border-black"
      />
      <br />
      <Link className="bg-teal-300" href="/with-template/analysics/revenue">
        Revenue
      </Link>
      <br />
      <Link className="bg-teal-300" href="/with-template/analysics/stats">
        Stats
      </Link>
      {children}
    </div>
  );
};

export default Template;
