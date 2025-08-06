import * as Yup from "yup";

export const yupSchema = Yup.object().shape({
  userName: Yup.string()
    .min(5, "Too Short!")
    .max(10, "Too Long!")
    .required("Required"),
  email: Yup.string().email("Invalid Email!").required("Required"),
  password: Yup.string()
    .min(7, "Password must be atleast 8 characters.")
    .required("Required"),
  rememberMe: Yup.bool(),
  confirmPassword: Yup.string()
    .min(7, "Password must be atleast 8 characters.")
    .required("Required")
    .oneOf([Yup.ref("password"), null], "Password must match"),
});
