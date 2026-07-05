import { useEffect, useState } from "react";
import logo from "../assets-2/logo-2.png";
import { useDispatch, useSelector } from "react-redux";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { register, resetAuthSlice } from "../store/slices/authSlice";
import { Search, BookOpen, BarChart3 } from "lucide-react";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();

  const { loading, error, message, isAuthenticated } = useSelector(
    (state) => state.auth,
  );

  const navigateTo = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append("name", name);
    data.append("email", email);
    data.append("password", password);
    dispatch(register(data));
  };

  useEffect(() => {
    if (message) {
      navigateTo(`/otp-verification/${email}`);
    }
    if (error) {
      toast.error(error);
      dispatch(resetAuthSlice());
    }
  }, [dispatch, email, error, message, navigateTo]);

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
              <img src={logo} alt="DigiLib Logo" className="h-20 w-auto" />
            </div>
            <h1 className="text-3xl font-bold mb-3 text-black">
              Create Account
            </h1>
            <p className="text-gray-600 text-sm mb-8">
              Start your reading journey and explore thousands of books.
            </p>
            <form onSubmit={handleRegister}>
              <div className="mb-5">
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  required
                  className="w-full px-4 py-3 border border-black rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                />
              </div>
              <div className="mb-5">
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="john@example.com"
                  required
                  className="w-full px-4 py-3 border border-black rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                />
              </div>
              <div className="mb-5">
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Password <span className="text-red-500">*</span>
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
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
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-black text-white font-semibold py-3 rounded-lg hover:bg-gray-800 transition duration-200 mb-6 cursor-pointer"
              >
                {loading ? "Creating Account..." : "Continue to Verification →"}
              </button>
            </form>
            <div className="text-center">
              <p className="text-gray-600 text-sm">
                Already have an account?{" "}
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
        <div className="hidden md:flex w-1/2 items-center justify-center bg-white text-white m-4 rounded-3xl p-10">
          <div className="flex flex-col items-center text-center max-w-md">
            {/* Logo */}
            <img
              src={logo}
              alt="DigiLib Logo"
              className="h-40 md:h-56 w-auto mb-10"
            />

            {/* Quote */}
            <h2 className="text-2xl md:text-3xl font-bold mb-3 text-black">
              Discover, borrow, and explore.
            </h2>

            <p className="text-sm mb-10 text-black">
              Access thousands of books, track your reading history, and manage
              your borrowing with ease.
            </p>

            {/* Badges */}
            <div className="flex flex-wrap gap-3 justify-center">
              <button className="bg-black hover:bg-gray text-white font-medium px-5 py-2 rounded-full transition flex items-center gap-2 cursor-default">
                <Search size={18} />
                Browse Books
              </button>

              <button className="bg-black hover:bg-gray text-white font-medium px-5 py-2 rounded-full transition flex items-center gap-2 cursor-default">
                <BarChart3 size={18} />
                Track Borrowing
              </button>

              <button className="bg-black hover:bg-gray text-white font-medium px-5 py-2 rounded-full transition flex items-center gap-2 cursor-default">
                <BookOpen size={18} />
                Reading History
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Register;
