import { useEffect, useState } from "react";
import logo2 from "../assets-2/logo-2.png";
import logo1 from "../assets-2/logo-1.png";
import logoWithTitle from "../assets-2/logo-with-title.png";
import { useDispatch, useSelector } from "react-redux";
import { login, resetAuthSlice } from "../store/slices/authSlice";
import { toast } from "react-toastify";
import { Link, Navigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();

  const { loading, error, isAuthenticated, message } = useSelector(
    (state) => state.auth,
  );

  const handleLogin = (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append("email", email);
    data.append("password", password);
    dispatch(login(data));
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
            <h1 className="text-3xl font-bold mb-3 text-black">Welcome back</h1>
            <p className="text-gray-600 text-sm mb-8">
              Please enter your details to access the library system.
            </p>
            <form onSubmit={handleLogin}>
              <div className="mb-5">
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 border border-black rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                />
              </div>
              <div className="mb-5">
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Password
                </label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 border border-black rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-black text-white font-semibold py-3 rounded-lg hover:bg-gray-800 transition duration-200 mb-6"
              >
                Sign in →
              </button>
              <div className="text-center mb-6">
                <Link
                  to={"/password/forgot"}
                  className="text-black text-sm hover:underline font-semibold"
                >
                  Forgot password?
                </Link>
              </div>
            </form>
            <div className="text-center">
              <p className="text-gray-600 text-sm">
                Don&apos;t have an account?{" "}
                <Link
                  to={"/register"}
                  className="text-black font-semibold hover:underline"
                >
                  Register now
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
              &quot;A library is not a luxury but one of the necessities of
              life.&quot;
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

export default Login;
