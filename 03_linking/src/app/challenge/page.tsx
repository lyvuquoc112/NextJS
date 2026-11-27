import Link from "next/link";
import React from "react";

const Home = () => {
  return (
    <div>
      <h1>Welcome to the Home Pages</h1>
      <p>
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Nobis, aliquid
        vero minus vitae, exercitationem autem esse tempore, ex harum cupiditate
        impedit. Officiis qui eos odio.
      </p>
      <Link href="/challenge/dashboard">
        Go to Dashboard
      </Link>
    </div>
  );
};

export default Home;
