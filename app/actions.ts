"use server";

import { revalidatePath } from "next/cache";
import { createTodo, deleteTodo, toggleTodo } from "@/lib/db";

export async function addTodoAction(formData: FormData) {
  const title = String(formData.get("title") ?? "");
  await createTodo(title);
  revalidatePath("/");
}

export async function toggleTodoAction(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  const nextDone = String(formData.get("nextDone") ?? "") === "true";

  await toggleTodo(id, nextDone);
  revalidatePath("/");
}

export async function deleteTodoAction(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  await deleteTodo(id);
  revalidatePath("/");
}
