import { useState, useEffect } from "react";
import { ArrowRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import {
  notifyErrorPromise,
  notifyPendingPromise,
  notifySuccessPromise,
} from "../../utils/Toast";
import { useDispatch } from "react-redux";
import { asyncDealerSignIn } from "../../store/actions/appActions";
import { Formik } from "formik";
import * as Yup from "yup";
import InputField from "../../components/formik/InputField";
import MfaVerify from "./MfaVerify";

const initialValues = { email: "", password: "" };

const validationSchema = Yup.object().shape({
  email: Yup.string().required("Email is required"),
  password: Yup.string().required("Password is required"),
});

const SignInDealer = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [mfaData, setMfaData] = useState(null);

  useEffect(() => {
    document.title = "Sign-In-Dealer";
  }, []);

  const handleSubmit = (val) => {
    const id = notifyPendingPromise("Signing in dealer...");
    dispatch(asyncDealerSignIn(val)).then((res) => {
      if (res?.requiresMfa) {
        notifySuccessPromise(id, "OTP sent to your email!");
        setMfaData({ sessionToken: res.sessionToken, email: res.email });
      } else if (res === 200) {
        notifySuccessPromise(id, "Dealer signed in successfully!");
        navigate("/dealer");
      } else {
        notifyErrorPromise(id, res?.message || "Sign in failed");
      }
    });
  };

  return (
    <section>
      <div className="grid grid-cols-1 lg:grid-cols-2 pb-14 container">
        <div className="flex items-center justify-center px-4 py-10 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
          {mfaData ? (
            <MfaVerify
              sessionToken={mfaData.sessionToken}
              email={mfaData.email}
              userType="Dealer"
              onSuccess={() => navigate("/dealer")}
              onBack={() => setMfaData(null)}
            />
          ) : (
            <div className="xl:mx-auto xl:w-full xl:max-w-sm 2xl:max-w-md">
              <h2 className="text-3xl font-bold leading-tight text-black sm:text-4xl">
                Dealer Login
              </h2>
              <p className="mt-2 text-sm text-gray-600">
                Don&apos;t have an account?{" "}
                <Link
                  to={`/register-dealer`}
                  className="font-semibold text-black transition-all duration-200 hover:underline"
                >
                  Create a free account
                </Link>
              </p>
              <Formik
                initialValues={initialValues}
                validationSchema={validationSchema}
                onSubmit={(values) => handleSubmit(values)}
              >
                {({ handleBlur, handleChange, handleSubmit, values, errors, touched, setValues }) => (
                  <div className="space-y-5 mt-5">
                    <InputField
                      title="Email"
                      name="email"
                      type="email"
                      placeHolder="Email address"
                      handleBlur={handleBlur("email")}
                      handleChange={handleChange("email")}
                      errors={errors?.email}
                      value={values?.email}
                      touched={touched?.email}
                    />
                    <InputField
                      title="Password"
                      name="password"
                      type="password"
                      placeHolder="Password"
                      handleBlur={handleBlur("password")}
                      handleChange={handleChange("password")}
                      errors={errors?.password}
                      value={values?.password}
                      touched={touched?.password}
                    />
                    <div className="flex flex-col gap-3">
                      <button
                        type="button"
                        onClick={() => setValues({ email: "dealer@gmail.com", password: "dealer123" })}
                        className="inline-flex w-full items-center justify-center rounded-lg border-2 border-gray-300 bg-white px-3.5 py-2.5 font-semibold text-gray-700 hover:bg-gray-50 active:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-400"
                      >
                        Try Demo Account
                      </button>
                      <button
                        onClick={handleSubmit}
                        type="button"
                        className="inline-flex w-full items-center justify-center rounded-lg bg-[#1572D3] hover:bg-blue-700 active:bg-blue-800 px-3.5 py-2.5 font-semibold text-white transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-1"
                      >
                        Continue <ArrowRight className="ml-2" size={16} />
                      </button>
                    </div>
                  </div>
                )}
              </Formik>
            </div>
          )}
        </div>
        <div className="h-full w-full overflow-hidden">
          <video
            src="/assets/video/sign-in.mp4"
            loop
            autoPlay
            muted
            className="h-full mt-[-5vh] pointer-events-none"
          />
        </div>
      </div>
    </section>
  );
};

export default SignInDealer;
