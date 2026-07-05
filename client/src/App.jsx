import { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import OTP from "./pages/OTP";
import ResetPassword from "./pages/ResetPassword";
import Unauthorized from "./pages/Unauthorized";
import { ToastContainer } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { getUser } from "./store/slices/authSlice";
import { fetchAllUsers } from "./store/slices/userSlice";
import { fetchAllBooks } from "./store/slices/bookSlice";
import {
  fetchAllBorrowedBooks,
  fetchUserBorrowedBooks,
  fetchBorrowRequests,
  fetchPendingBorrowRequests,
} from "./store/slices/borrowSlice";

const App = () => {
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getUser());
    dispatch(fetchAllBooks());

    if (isAuthenticated && user?.role === "User") {
      dispatch(fetchUserBorrowedBooks());
      dispatch(fetchBorrowRequests());
    }
    if (isAuthenticated && user?.role === "Admin") {
      dispatch(fetchAllUsers());
      dispatch(fetchAllBorrowedBooks());
      dispatch(fetchPendingBorrowRequests());
    }
  }, [dispatch, isAuthenticated, user?.role]);

  return (
    <Router>
      <Routes>
        <Route path="/" element={isAuthenticated ? <Home /> : <LandingPage />} />
        <Route path="/dashboard" element={<Home />} />
        <Route path="/borrow-requests" element={<Home />} />
        <Route 
          path="/admin" 
          element={isAuthenticated && user?.role === "Admin" ? <Home /> : <Unauthorized />} 
        />
        <Route 
          path="/manage-books" 
          element={isAuthenticated && user?.role === "Admin" ? <Home /> : <Unauthorized />} 
        />
        <Route 
          path="/users" 
          element={isAuthenticated && user?.role === "Admin" ? <Home /> : <Unauthorized />} 
        />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/password/forgot" element={<ForgotPassword />} />
        <Route path="/otp-verification/:email" element={<OTP />} />
        <Route path="/password/reset/:token" element={<ResetPassword />} />
      </Routes>
      <ToastContainer theme="dark" />
    </Router>
  );
};

export default App;
