import Link from "next/link";

import React from "react";

const Navbar = () => {
  return (
    <nav>
      <ul>
        <div>
          <h1>Logo</h1>
        </div>

        <div>
          <Link href="/livecoding/">Home</Link>
          <Link href="/livecoding/about">About</Link>
          <Link href="/livecoding/portfolio">Portfolio</Link>
        </div>
      </ul>
    </nav>
  );
};

export default Navbar;
