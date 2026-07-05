import { useEffect, useState } from "react";
import logo2 from "../assets-2/logo-2.png";
import logo1 from "../assets-2/logo-1.png";
import logoWithTitle from "../assets-2/logo-with-title.png";
import { Link, Navigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { otpVerification, resetAuthSlice } from "../store/slices/authSlice";
import { toast } from "react-toastify";

const OTP = () => {
  const { email } = useParams();
  const [otp, setOtp] = useState("");
  const dispatch = useDispatch();

  const { loading, error, isAuthenticated, message } = useSelector(
    (state) => state.auth,
  );

  const handleOtpVerification = (e) => {
    e.preventDefault();
    dispatch(otpVerification(email, otp));
  };

  useEffect(() => {
    if (message) {
      toast.success(message);
      dispatch(resetAuthSlice());
    }
    if (error) {
      toast.error(error);
      dispatch(resetAuthSlice());
    }
  }, [dispatch, error, message]);

  if (isAuthenticated) {
    return <Navigate to="/" />;
  }

  return (
    <>
      <div className="flex flex-col justify-center md:flex-row h-screen bg-white">
        {/* Left Side */}
        <div className="w-full md:w-1/2 flex items-center justify-center bg-white p-8 relative">
          <div className="max-w-sm w-full">
            <div className="flex justify-start mb-8">
              {/* Small screens */}
              <img
                src={logoWithTitle}
                alt="Libris Logo"
                className="h-14 w-auto md:hidden"
              />

              {/* Medium and up */}
              <img
                src={logo2}
                alt="Libris Logo"
                className="h-20 w-auto hidden md:block"
              />
            </div>
            <h1 className="text-3xl font-bold mb-3 text-black">Verify Your Email</h1>
            <p className="text-gray-600 text-sm mb-8">
              Enter the OTP sent to your email to verify your account.
            </p>
            <form onSubmit={handleOtpVerification}>
              <div className="mb-5">
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  OTP Code
                </label>
                <input
                  type="number"
                  placeholder="Enter OTP"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="w-full px-4 py-3 border border-black rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-black text-white font-semibold py-3 rounded-lg hover:bg-gray-800 transition duration-200 mb-6"
              >
                Verify →
              </button>
            </form>
            <div className="text-center">
              <p className="text-gray-600 text-sm">
                Didn&apos;t receive the code?{" "}
                <Link
                  to="/register"
                  className="text-black font-semibold hover:underline"
                >
                  Back to Register
                </Link>
              </p>
            </div>
          </div>
        </div>
        {/* Right Side */}
        <div className="hidden md:flex w-1/2 items-center justify-center bg-white text-white m-4 rounded-3xl">
          <div className="flex flex-col items-center text-center px-6">
            <img
              src={logo1}
              alt="Logo"
              className="h-64 md:h-80 lg:h-[28rem] w-auto mb-12"
            />

            <p className="text-lg text-black">
              &quot;A library is not a luxury but one of the necessities of life.&quot;
            </p>
            <p className="text-sm italic mt-2 text-black">
              — Henry Ward Beecher
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default OTP;
