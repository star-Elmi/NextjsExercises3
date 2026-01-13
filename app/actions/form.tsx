"use server"

export type FormState = {
  success: boolean
  message: string
  errors: {
    name?: string
    email?: string
    password?: string
  }
}

export async function register(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const name = formData.get("name")?.toString().trim()
  const email = formData.get("email")?.toString().trim()
  const password = formData.get("password")?.toString()

  const errors: FormState["errors"] = {}

  if (!name) {
    errors.name = "Name is required"
  }

  if (!email) {
    errors.email = "Email is required"
  }

  if (!password || password.length < 6) {
    errors.password = "Password must be at least 6 characters"
  }

  if (Object.keys(errors).length > 0) {
    return {
      success: false,
      message: "",
      errors,
    }
  }

  return {
    success: true,
    message: "Registration successful",
    errors: {},
  }
}
