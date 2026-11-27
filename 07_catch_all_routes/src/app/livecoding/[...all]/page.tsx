import React, { Suspense } from "react";

interface ProjectProps {
  params: Promise<{ all: string[] }>;
}

const ProjectCotent = async ({ params }: ProjectProps) => {
  const { all } = await params;
  console.log("-------------", all);
  return (
    <div>
      <h1>Project {all}</h1> <br />
      All Routes{""}
      {all.map((p) => (
        <li key={p}>{p}</li>
      ))}
    </div>
  );
};

const Project = async ({ params }: ProjectProps) => {
  return (
    <Suspense fallback={<div>Loading project...</div>}>
      <ProjectCotent params={params} />
    </Suspense>
  );
};

export default Project;
