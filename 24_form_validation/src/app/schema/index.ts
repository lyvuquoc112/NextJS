import { z } from "zod";

// 1. Basic Validation
// export const signUpSchema = z.object({
//   name: z.string().trim().min(2, "Name must be at least 2 characters."),
//   email: z.string().trim().email("Enter a valid email address."),
//   password: z.string().min(8, "Password must be at least 8 characters."),
// });

// 2. Complex Validation
export const signUpSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters.")
    .max(50, "Name must be at most 50 characters.")
    .regex(/^[a-zA-Z\s]+$/, "Name can only contain letters and spaces."),
  email: z
    .string()
    .email("Enter a valid email address.")
    .refine(
      (val) => val.endsWith("@example.com") || val.endsWith("@example.org"),
      {
        message: "Email must be from example.com or example.org domain.",
      },
    ),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters.")
    .max(20, "Password must be at most 20 characters.")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/,
      {
        message:
          "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character.",
      },
    ),
});
