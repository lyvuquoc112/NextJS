"use server";

import { prisma } from "@/utils/prisma";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

export async function createMovie(formData: FormData) {
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const imageUrl = formData.get("imageUrl") as string;

  await prisma.orm.Movie.create({
    title,
    description,
    image: imageUrl,
  });

  redirect("/all-movies");
}

export async function updateMovie(formData: FormData) {
  const movieID = formData.get("movieID");
  if (typeof movieID !== "string" || movieID.trim() === "") {
    throw new Error("Movie ID is required.");
  }

  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const imageUrl = formData.get("imageUrl") as string;

  await prisma.orm.Movie.where({ id: movieID }).update({
    title,
    description,
    image: imageUrl,
  });

  revalidatePath("/all-movies");
}

export async function deleteMovie(formData: FormData) {
  const movieId = formData.get("movieID") as string;
  await prisma.orm.Movie.where({ id: movieId }).delete();
  revalidatePath("/all-movies");
}

export async function editMovie(formData: FormData) {
  const movieId = formData.get("movieID") as string;
  const newTitle = formData.get("title") as string;
  const newDescription = formData.get("description") as string;
  const newImageUrl = formData.get("imageUrl") as string;

  await prisma.orm.Movie.where({ id: movieId }).update({
    title: newTitle,
    description: newDescription,
    image: newImageUrl,
  });
  revalidatePath("/all-movies");
}
