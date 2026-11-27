import React from "react";
import { Suspense } from "react";

const UserContent = async ({
  params,
}: {
  params: Promise<{ user: string }>;
}) => {
  const { user } = await params;
  console.log("User:", user);
  return <div>User {user}</div>;
};

const User = ({ params }: { params: Promise<{ user: string }> }) => {
  return (
    <Suspense fallback={<div>Loading user...</div>}>
      <UserContent params={params} />
    </Suspense>
  );
};

export default User;
