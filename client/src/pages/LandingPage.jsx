import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllBooks } from "../store/slices/bookSlice";
import {
  BookOpen,
  Users,
  Globe,
  ArrowRight,
  Moon,
  Sun,
} from "lucide-react";

const LandingPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { books, loading } = useSelector((state) => state.book);
  const { isAuthenticated } = useSelector((state) => state.auth);
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem("theme");
    return saved ? saved === "dark" : false;
  });

  useEffect(() => {
    dispatch(fetchAllBooks());
  }, [dispatch]);

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/dashboard");
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  const featuredBooks = books?.slice(0, 6) || [];

  const theme = {
    bg: isDark ? "bg-black" : "bg-white",
    navBg: isDark ? "bg-black/95 border-gray-800" : "bg-white border-gray-200",
    text: isDark ? "text-white" : "text-black",
    textSecondary: isDark ? "text-gray-400" : "text-gray-600",
    textTertiary: isDark ? "text-gray-300" : "text-gray-700",
    border: isDark ? "border-gray-800" : "border-gray-300",
    card: isDark
      ? "bg-gray-900/50 border-gray-800"
      : "bg-white border-gray-200",
    cardHover: isDark ? "hover:border-gray-500" : "hover:border-black",
    button: isDark
      ? "bg-gray-700 hover:bg-gray-600"
      : "bg-black hover:bg-gray-800",
    buttonText: "text-white",
    sectionBg: isDark ? "bg-gray-700" : "bg-black",
    inputBg: isDark
      ? "bg-gray-900 border-gray-700"
      : "bg-gray-100 border-gray-300",
    featureIconColor: isDark ? "text-gray-300" : "text-black",
  };

  return (
    <div className={`min-h-screen overflow-x-hidden ${theme.bg}`}>
      {/* Navigation Bar */}
      <nav className={`sticky top-0 z-50 ${theme.navBg}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <BookOpen className={`w-8 h-8 ${theme.featureIconColor}`} />
              <span className={`text-2xl font-bold ${theme.text}`}>
                DigiLib
              </span>
            </div>
            <div className="flex gap-4 items-center">
              <button
                onClick={() => navigate("/login")}
                className={`px-6 py-2 ${theme.text} hover:opacity-70 transition-opacity font-medium`}
              >
                Sign In
              </button>
              <button
                onClick={() => navigate("/register")}
                className={`px-6 py-2 ${theme.button} ${theme.buttonText} rounded-lg font-medium transition-colors`}
              >
                Sign Up
              </button>
              <button
                onClick={() => setIsDark(!isDark)}
                className={`p-2 rounded-lg transition-colors ${
                  isDark
                    ? "bg-gray-900 text-gray-200 hover:bg-gray-800"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
                title={isDark ? "Light Mode" : "Dark Mode"}
              >
                {isDark ? (
                  <Sun className="w-5 h-5" />
                ) : (
                  <Moon className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        className={`relative py-20 sm:py-32 lg:py-40 ${theme.bg} w-full overflow-visible`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full min-h-0">
            {/* Left Content */}
            <div className="space-y-8 min-h-0 overflow-visible">
              <div>
                <h1
                  className={`text-5xl sm:text-6xl lg:text-7xl font-bold ${theme.text} leading-tight mb-4`}
                >
                  Your Gateway to{" "}
                  <span className={theme.textTertiary}>Infinite Knowledge</span>
                </h1>
                <p className={`text-xl ${theme.textSecondary} leading-relaxed`}>
                  Discover thousands of books, manage your reading journey, and
                  connect with a vibrant community of book lovers. Our digital
                  library brings the world of literature to your fingertips.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => navigate("/register")}
                  className={`px-8 py-4 ${theme.button} ${theme.buttonText} rounded-lg font-semibold flex items-center justify-center gap-2 transition-all duration-300 transform hover:scale-105`}
                >
                  Start Reading
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  onClick={() => {
                    document
                      .getElementById("books-section")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className={`px-8 py-4 border-2 ${isDark ? "border-gray-500 text-gray-300 hover:bg-gray-700 hover:text-white" : "border-black text-black hover:bg-black hover:text-white"} rounded-lg font-semibold transition-all duration-300`}
                >
                  Explore Books
                </button>
              </div>

              {/* Stats */}
              <div
                className={`grid grid-cols-3 gap-6 pt-8 border-t ${theme.border}`}
              >
                <div>
                  <p
                    className={`text-3xl font-bold ${isDark ? "text-gray-200" : "text-black"}`}
                  >
                    {books?.length || 0}+
                  </p>
                  <p className={`${theme.textSecondary} mt-2`}>
                    Books Available
                  </p>
                </div>
                <div>
                  <p
                    className={`text-3xl font-bold ${isDark ? "text-gray-200" : "text-black"}`}
                  >
                    10K+
                  </p>
                  <p className={`${theme.textSecondary} mt-2`}>
                    Active Readers
                  </p>
                </div>
                <div>
                  <p
                    className={`text-3xl font-bold ${isDark ? "text-gray-200" : "text-black"}`}
                  >
                    24/7
                  </p>
                  <p className={`${theme.textSecondary} mt-2`}>
                    Access Anytime
                  </p>
                </div>
              </div>
            </div>

            {/* Right Side - Floating Cards */}
            <div className="relative hidden lg:block overflow-visible min-h-0">
              <div
                className={`absolute inset-0 ${isDark ? "bg-gradient-to-br from-gray-800/20 to-gray-700/20" : "bg-gradient-to-br from-black/25 to-gray-900/20"} rounded-3xl blur-3xl`}
              ></div>
              <div className="relative space-y-4">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className={`${theme.card} rounded-xl p-4 transform hover:scale-105 transition-transform duration-300`}
                    style={{
                      marginLeft: `${i * 20}px`,
                      animation: `float ${3 + i}s ease-in-out infinite`,
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <BookOpen
                        className={`w-6 h-6 ${theme.featureIconColor}`}
                      />
                      <div>
                        <p className={`${theme.text} font-semibold`}>
                          Featured Read
                        </p>
                        <p className={`${theme.textSecondary} text-sm`}>
                          {featuredBooks[i]?.title || "Mystery Book"}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <style>{`
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
          }
        `}</style>
      </section>

      {/* Features Section */}
      <section className={`py-20 ${theme.sectionBg}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className={`text-4xl font-bold text-white mb-4`}>
              Why Choose Our Library?
            </h2>
            <p
              className={`text-xl ${isDark ? theme.textSecondary : "text-white"}`}
            >
              Everything you need for a complete reading experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <BookOpen className="w-8 h-8" />,
                title: "Vast Collection",
                description:
                  "Access the most popular books across all genres and languages",
              },
              {
                icon: <Users className="w-8 h-8" />,
                title: "Time Saving",
                description:
                  "Get your request approved faster and start reading immediately",
              },
              {
                icon: <Globe className="w-8 h-8" />,
                title: "Always Available",
                description:
                  "Access your books anytime, anywhere on any device",
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className={`${theme.card} rounded-xl p-8 ${theme.cardHover} transition-colors duration-300`}
              >
                <div className={`${theme.featureIconColor} mb-4`}>
                  {feature.icon}
                </div>
                <h3 className={`text-xl font-bold ${theme.text} mb-3`}>
                  {feature.title}
                </h3>
                <p className={theme.textSecondary}>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Books Section */}
      <section id="books-section" className={`py-20 lg:py-32 ${theme.bg}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className={`text-4xl font-bold ${theme.text} mb-4`}>
              Featured Books
            </h2>
            <p className={`text-xl ${theme.textSecondary}`}>
              Discover some of our most popular titles
            </p>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className={`${isDark ? "bg-gray-900/50" : "bg-gray-200"} rounded-lg h-64 animate-pulse`}
                ></div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {featuredBooks.map((book) => (
                <div key={book._id} className="group cursor-pointer">
                  <div
                    className={`relative overflow-hidden rounded-lg ${isDark ? "bg-gray-900" : "bg-gray-200"} h-64 flex items-center justify-center hover:scale-105 transition-transform duration-300`}
                  >
                    <div className="text-center p-4">
                      <BookOpen
                        className={`w-16 h-16 ${isDark ? "text-gray-600" : "text-gray-600"} mx-auto mb-2 opacity-60`}
                      />
                      <p
                        className={`${theme.text} font-semibold text-sm line-clamp-2`}
                      >
                        {book.title}
                      </p>
                      <p
                        className={`${theme.textSecondary} text-xs mt-2 line-clamp-1`}
                      >
                        {book.author}
                      </p>
                    </div>
                  </div>
                  <p
                    className={`${theme.text} font-semibold mt-3 line-clamp-2 ${isDark ? "group-hover:text-gray-300" : "group-hover:text-gray-700"} transition-colors`}
                  >
                    {book.title}
                  </p>
                  <p className={`${theme.textSecondary} text-sm mt-1`}>
                    {book.author}
                  </p>
                </div>
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Link
              to="/register"
              className={`inline-flex items-center gap-2 px-8 py-4 ${theme.button} ${theme.buttonText} rounded-lg font-semibold transition-all duration-300 transform hover:scale-105`}
            >
              Browse All Books
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className={`py-20 ${isDark ? "bg-gray-700 border-y border-gray-800" : "bg-black border-y border-gray-300"}`}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className={`text-4xl font-bold text-white mb-6`}>
            Ready to Start Your Reading Journey?
          </h2>
          <p
            className={`text-lg ${isDark ? "text-gray-200" : "text-gray-300"} mb-8`}
          >
            Join thousands of book lovers and discover your next favorite read
            today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate("/register")}
              className={`px-8 py-4 border-2 border-white text-white hover:bg-white hover:text-black rounded-lg font-semibold transition-colors`}
            >
              Create Account
            </button>
            <button
              onClick={() => navigate("/login")}
              className={`px-8 py-4 border-2 ${isDark ? "border-gray-500 text-gray-200 hover:bg-gray-600 hover:text-white" : "border-white text-white hover:bg-white hover:text-black"} rounded-lg font-semibold transition-colors`}
            >
              Already a Member?
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className={`${isDark ? "bg-black border-t border-gray-800" : "bg-black border-t border-gray-800"} py-12`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border-t border-gray-800 pt-8">
            <p className="text-center text-gray-400">
              © 2024 Library Management System. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
