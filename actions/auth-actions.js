"use server";

import { hashUserPassword } from "@/lib/hash";
import { createUser } from "@/lib/user";

export async function signup(prevState, formData) {
  const email = formData.get("email");
  const password = formData.get("password");

  // Data validation
  let errors = {};

  if (!email || email.trim().length === 0 || !email.includes("@")) {
    errors.email = "Please enter a valid email address.";
  }

  if (!password || password.trim().length < 8) {
    errors.password = "Password must be at least 8 characters long.";
  }

  if (Object.keys(errors).length > 0) {
    return { errors };
  }

  // Generate a secure hash of the user's password
  const hashedPassword = hashUserPassword(password);

  // Store the new user with the hashed password
  createUser(email, hashedPassword);
}
