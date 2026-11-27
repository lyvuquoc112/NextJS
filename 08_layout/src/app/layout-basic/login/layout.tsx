import Link from "next/link";
import React from "react";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      <ul className="login-menu">
        <li>
          <Link href="/layout-basic/login">Login Main</Link>
        </li>
        <li>
          <Link href="/layout-basic/login/loginuser">Login Regular User</Link>
        </li>
        <li>
          <Link href="/layout-basic/login/loginadmin">Login Admin</Link>
        </li>
      </ul>

      {children}
    </div>
  );
};

export default Layout;
