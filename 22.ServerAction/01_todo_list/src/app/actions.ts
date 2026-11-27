"use server";

import { db } from "@/utils/db";
import { refresh } from "next/cache";

function getTodoId(formData: FormData) {
  const inputIdValue = formData.get("inputId");
  if (typeof inputIdValue !== "string" || inputIdValue.trim() === "") {
    throw new Error("Todo ID must be a valid integer.");
  }

  const inputId = Number(inputIdValue);
  if (!Number.isSafeInteger(inputId) || inputId < 1) {
    throw new Error("Todo ID must be a valid integer.");
  }

  return inputId;
}

export async function createTodo(formData: FormData) {
  const input = formData.get("input") as string;
  await db.todo.create({ data: { input } });
  refresh();
}

export async function editTodo(formData: FormData) {
  const input = formData.get("input") as string;
  const id = getTodoId(formData);

  await db.todo.update({
    where: { id },
    data: { input },
  });
  refresh();
}

export async function deleteTodo(formData: FormData) {
  const id = getTodoId(formData);

  await db.todo.deleteMany({ where: { id } });
  refresh();
}
