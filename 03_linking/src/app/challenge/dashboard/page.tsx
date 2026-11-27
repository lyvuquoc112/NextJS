import Link from "next/link";
import React from "react";

const Dashboard = () => {
  return (
    <div>
      <h1>Dashboard</h1>
      <nav>
        <ul>
          <li>
            <Link href="/challenge">Home</Link>
          </li>
          <li>
            <Link href="/challenge/dashboard/settings">Settings</Link>
          </li>
          <li>
            <Link href="/challenge/dashboard/profile">Profile</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Dashboard;
