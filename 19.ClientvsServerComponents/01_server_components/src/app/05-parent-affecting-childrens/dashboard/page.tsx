"use client";1
import Password from "@/components/Password";
import Profile from "@/components/Profile";
import Settings from "@/components/Settings";
import React, { Profiler } from "react";

const Dashboard = () => {
  return (
    <div>
      <Settings />
      <Profile />
      <Password />
    </div>
  );
};

export default Dashboard;
