import { useFormik } from "formik";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import * as Yup from "yup";
import type { RootState } from "../toolkit/store";


// ✅ Validation Schema using Yup
const LoginSchema = Yup.object({
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});

const LoginForm = () => {

  const navigate = useNavigate();

  const getData = useSelector((state:RootState) => state.counter.value);

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: LoginSchema,
    onSubmit: (values, { resetForm }) => {
      localStorage.setItem("token", values?.email);
      navigate("/dashboard");
      alert(values?.email + " logged in successfully!" + values?.password);
      resetForm();
    },
  });

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-cyan-500 to-blue-600 px-8">
      {/* <button onClick={() => dispatch(decrement(2))}>-</button>
      <button onClick={() => dispatch(increment(3))}>+</button> */}
      <form
        onSubmit={formik.handleSubmit}
        className="bg-white w-full max-w-3xl p-10 rounded-2xl shadow-lg"
      >
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
          Login {getData}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-gray-700 font-medium mb-2"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.email}
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 ${
                formik.touched.email && formik.errors.email
                  ? "border-red-500 focus:ring-red-500"
                  : "border-gray-300 focus:ring-cyan-500"
              }`}
            />
            {formik.touched.email && formik.errors.email ? (
              <div className="text-red-500 text-sm mt-1">
                {formik.errors.email}
              </div>
            ) : null}
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="block text-gray-700 font-medium mb-2"
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.password}
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 ${
                formik.touched.password && formik.errors.password
                  ? "border-red-500 focus:ring-red-500"
                  : "border-gray-300 focus:ring-cyan-500"
              }`}
            />
            {formik.touched.password && formik.errors.password ? (
              <div className="text-red-500 text-sm mt-1">
                {formik.errors.password}
              </div>
            ) : null}
          </div>
        </div>

        <button
          type="submit"
          className="!mt-8 !w-full !bg-cyan-500 !text-white !py-3 !rounded-lg !font-semibold hover:!bg-cyan-600 !transition-all !duration-200"
        >
          Login
        </button>

        <p className="text-sm text-center text-gray-600 mt-10">
          Don’t have an account?{" "}
          <a
            href="#"
            className="bg-cyan-500 !text-white px-4 py-2 rounded hover:bg-cyan-600 transition-all"
          >
            Sign up
          </a>
        </p>
      </form>
    </div>
  );
};

export default LoginForm;
