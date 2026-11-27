import React, { Suspense } from "react";

interface UserProfileContentProps {
  params: Promise<{
    id: string;
  }>;
}

const UserProfileContent = async ({ params }: UserProfileContentProps) => {
  const { id } = await params;

  return (
    <div>
      <h1>User Profile:{id}</h1>
    </div>
  );
};

const UserProfilePage = async ({ params }: UserProfileContentProps) => {
  return (
    <Suspense fallback={<div>Loading user profile...</div>}>
      <UserProfileContent params={params} />
    </Suspense>
  );
};

export default UserProfilePage;
