"use server";

import { signUpSchema } from "@/app/schema";
import { z } from "zod";

type SignUpActionResult =
  | { status: "error"; message: string }
  | { status: "success"; message: string };

export async function signUpAction(
  values: z.infer<typeof signUpSchema>,
): Promise<SignUpActionResult> {
  const result = signUpSchema.safeParse(values);

  if (!result.success) {
    return { status: "error", message: result.error.message };
  }

  return {
    status: "success",
    message: "Form validated successfully. No account has been created yet.",
  };
}
