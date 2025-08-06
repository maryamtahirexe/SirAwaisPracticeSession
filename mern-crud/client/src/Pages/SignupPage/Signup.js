import React, { useEffect } from "react";
import { Icon } from "@iconify/react";
import InputField from "../../components/InputField/InputField";
import { Formik, Form } from "formik";
import { yupSchema } from "../../utils/yupSchema";
import { createAccount } from "../../redux/feature/auth/slice";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

function Signup() {
  const { loading, token, error } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (token) {
      navigate("/dashboard");
    }
  }, [token, navigate]);

  return (
    <div className="flex min-h-screen">
      <div className="section1 w-[50%] flex justify-center items-center flex-col">
        <div className="w-[80%] bg-white px-4 sm:px-6 md:px-8 lg:px-10 py-8 max-w-md">
          <div className="mt-10">
            <h1 className="text-[27px] font-normal mb-[16px]">
              Create your account
            </h1>
            <Formik
              initialValues={{
                userName: "",
                email: "",
                password: "",
                confirmPassword: "",
              }}
              validationSchema={yupSchema}
              onSubmit={(values) => {
                console.log("values", values);
                dispatch(createAccount(values));
                values.password = "";
                values.confirmPassword = "";
              }}
            >
              {({ errors, touched, values, handleChange }) => (
                <Form>
                  <InputField
                    text="User Name"
                    placeholder="Enter your username"
                    type="text"
                    icon="ph:user-light"
                    name="userName"
                    value={values.userName}
                    onChange={handleChange}
                    errors={errors}
                    touched={touched}
                  />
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
                  <InputField
                    text="Confirm Password"
                    placeholder="Enter your confirm password"
                    type="password"
                    name="confirmPassword"
                    icon="mdi:password-outline"
                    value={values.confirmPassword}
                    onChange={handleChange}
                    errors={errors}
                    touched={touched}
                  />

                  <div className="flex w-full">
                    <button
                      type="submit"
                      className="flex items-center justify-center focus:outline-none text-white text-sm sm:text-base bg-blue-600 hover:bg-blue-700 rounded py-2 w-full transition duration-150 ease-in"
                    >
                      <span className="mr-2 uppercase">signup</span>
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
          <div className="flex justify-center items-center mt-6">
            <Link
              to="/"
              className="inline-flex items-center font-bold text-blue-500 hover:text-blue-700 text-xs text-center"
            >
              <span>
                <Icon icon="mingcute:user-add-fill" className="text-[22px]" />
              </span>
              <span className="ml-2">Already have an account?</span>
            </Link>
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

export default Signup;
