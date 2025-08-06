import React from "react";
import InputField from "../../components/InputField/InputField";
import { Link, useNavigate } from "react-router-dom"; 
import { Formik, Form } from "formik";
import { SigninSchema } from "../../utils/signinSchema";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../../redux/feature/auth/slice";
import { Icon } from "@iconify/react";

function Login() {
  const { token, loading, error, status } = useSelector((state) => state.auth);
  console.log("error", error);
  console.log("status", status);

  const dispatch = useDispatch();
  const navigate = useNavigate(); 

  if (token) {
    navigate("/dashboard");
  }

  return (
    <div className="flex min-h-screen">
      <div className="section1 w-[50%] flex justify-center items-center flex-col ">
        <div className="w-[80%] bg-white px-4 sm:px-6 md:px-8 lg:px-10 py-8 max-w-md">
          <div className="mt-10">
            <h1 className="text-[27px] font-normal">Welcome back!</h1>
            <p className="mb-[16px]">Please enter your details</p>
            <Formik
              initialValues={{
                email: "",
                password: "",
              }}
              validationSchema={SigninSchema}
              onSubmit={(values) => {
                console.log("values", values);
                dispatch(login(values));
                values.password = "";
              }}
            >
              {({ errors, touched, values, handleChange }) => (
                <Form>
                  <InputField
                    text="Email"
                    placeholder="Enter your email"
                    type="email"
                    name="email"
                    icon="iconamoon:email-light"
                    value={values.email}
                    onChange={handleChange}
                    errors={errors}
                    touched={touched}
                  />
                  <InputField
                    text="Password"
                    placeholder="Enter your password"
                    type="password"
                    name="password"
                    icon="mdi:password-outline"
                    value={values.password}
                    onChange={handleChange}
                    errors={errors}
                    touched={touched}
                  />
                  {error && (
                    <div>
                      <p className="text-[red]">{error}</p>
                    </div>
                  )}

                  <div className="flex items-center mb-6 -mt-4">
                    <div className="flex ml-auto">
                      <Link
                        to="/signup"
                        className="inline-flex text-xs sm:text-sm text-blue-500 hover:text-blue-700"
                      >
                        Don't have an account?
                      </Link>
                    </div>
                  </div>

                  <div className="flex w-full">
                    <button
                      type="submit"
                      className="flex items-center justify-center focus:outline-none text-white text-sm sm:text-base bg-blue-600 hover:bg-blue-700 rounded py-2 w-full transition duration-150 ease-in"
                    >
                      <span className="mr-2 uppercase">signIn</span>
                      <span>
                        <Icon
                          icon="ph:arrow-circle-right"
                          className="text-[19px]"
                        />
                      </span>
                    </button>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      </div>
      <div className="w-1/2 bg-blue-500 section2 flex justify-center items-center h-screen">
        <div>
          <p className="text-white text-4xl">My Social App</p>
        </div>
      </div>
    </div>
  );
}

export default Login;
