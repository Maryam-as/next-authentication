"use server";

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

  // Store it in the database (create a new user)
}
