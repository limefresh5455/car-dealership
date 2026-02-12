import * as Yup from "yup";

export const authSchema = Yup.object({
  username: Yup.string()
    .trim()
    .required("Username is required"),

  password: Yup.string()
    .min(3, "Password must be at least 3 characters")
    .required("Password is required"),

  rememberMe: Yup.boolean(),
});
