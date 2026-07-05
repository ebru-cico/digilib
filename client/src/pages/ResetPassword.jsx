import { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import logo2 from "../assets-2/logo-2.png";
import logo1 from "../assets-2/logo-1.png";
import logoWithTitle from "../assets-2/logo-with-title.png";
import { useDispatch, useSelector } from "react-redux";
import { resetAuthSlice, resetPassword } from "../store/slices/authSlice";
import { toast } from "react-toastify";

const ResetPassword = () => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const { token } = useParams();

  const dispatch = useDispatch();

  const { loading, error, message, isAuthenticated } = useSelector(
    (state) => state.auth,
  );

  const handleResetPassword = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("password", password);
    formData.append("confirmPassword", confirmPassword);
    dispatch(resetPassword(formData, token));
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
            <h1 className="text-3xl font-bold mb-3 text-black">Reset Password</h1>
            <p className="text-gray-600 text-sm mb-8">
              Enter your new password and confirm it to reset your password.
            </p>
            <form onSubmit={handleResetPassword}>
              <div className="mb-5">
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  New Password
                </label>
                <input
                  type="password"
                  placeholder="Enter new password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 border border-black rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                />
                
                {/* Password Requirements */}
                <div className="mt-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <p className="text-xs font-semibold text-gray-700 mb-2">Password must contain:</p>
                  <ul className="text-xs space-y-1 text-gray-600">
                    <li className={`flex items-center gap-2 ${password.length >= 8 && password.length <= 16 ? "text-green-600 font-medium" : ""}`}>
                      <span>{password.length >= 8 && password.length <= 16 ? "✓" : "○"}</span>
                      8-16 characters
                    </li>
                    <li className={`flex items-center gap-2 ${/[A-Z]/.test(password) ? "text-green-600 font-medium" : ""}`}>
                      <span>{/[A-Z]/.test(password) ? "✓" : "○"}</span>
                      At least one uppercase letter (A-Z)
                    </li>
                    <li className={`flex items-center gap-2 ${/[a-z]/.test(password) ? "text-green-600 font-medium" : ""}`}>
                      <span>{/[a-z]/.test(password) ? "✓" : "○"}</span>
                      At least one lowercase letter (a-z)
                    </li>
                    <li className={`flex items-center gap-2 ${/\d/.test(password) ? "text-green-600 font-medium" : ""}`}>
                      <span>{/\d/.test(password) ? "✓" : "○"}</span>
                      At least one digit (0-9)
                    </li>
                    <li className={`flex items-center gap-2 ${/[@$!%*?&]/.test(password) ? "text-green-600 font-medium" : ""}`}>
                      <span>{/[@$!%*?&]/.test(password) ? "✓" : "○"}</span>
                      One special character (@, $, !, %, *, ?, &)
                    </li>
                  </ul>
                </div>
              </div>
              <div className="mb-5">
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Confirm Password
                </label>
                <input
                  type="password"
                  placeholder="Confirm new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-4 py-3 border border-black rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-black text-white font-semibold py-3 rounded-lg hover:bg-gray-800 transition duration-200 mb-6"
              >
                Reset Password →
              </button>
            </form>
            <div className="text-center">
              <p className="text-gray-600 text-sm">
                Remember your password?{" "}
                <Link
                  to="/login"
                  className="text-black font-semibold hover:underline"
                >
                  Back to Login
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

export default ResetPassword;
