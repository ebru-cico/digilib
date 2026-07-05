import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Navigate, useLocation } from "react-router-dom";
import SideBar from "../layout/SideBar";
import UserDashboard from "../components/UserDashboard";
import AdminDashboard from "../components/AdminDashboard";
import BookManagement from "../components/BookManagement";
import UserBooks from "../components/UserBooks";
import Users from "../components/Users";
import MyBorrowedBooks from "../components/MyBorrowedBooks";
import BorrowRequests from "../components/BorrowRequests";

const Home = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selectedComponent, setSelectedComponent] = useState("");

  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const location = useLocation();

  useEffect(() => {
    if (location.pathname === "/borrow-requests") {
      setSelectedComponent("Borrow Management");
    } else if (location.pathname === "/admin") {
      setSelectedComponent("Dashboard");
    } else if (location.pathname === "/manage-books") {
      setSelectedComponent("Books");
    } else if (location.pathname === "/users") {
      setSelectedComponent("Users");
    }
  }, [location.pathname]);

  if (!isAuthenticated) {
    return <Navigate to={"/login"} />;
  }

  return (
    <>
      <div className="relative md:pl-64 flex min-h-screen bg-gray-100">
        <SideBar
          isSidebarOpen={isSidebarOpen}
          setIsSidebarOpen={setIsSidebarOpen}
          selectedComponent={selectedComponent}
          setSelectedComponent={setSelectedComponent}
        />
        {(() => {
          switch (selectedComponent) {
            case "Dashboard":
              return user?.role === "User" ? (
                <UserDashboard
                  isSidebarOpen={isSidebarOpen}
                  setIsSidebarOpen={setIsSidebarOpen}
                  setSelectedComponent={setSelectedComponent}
                />
              ) : (
                <AdminDashboard
                  isSidebarOpen={isSidebarOpen}
                  setIsSidebarOpen={setIsSidebarOpen}
                />
              );

            case "Books":
              return user?.role === "Admin" ? (
                <BookManagement
                  isSidebarOpen={isSidebarOpen}
                  setIsSidebarOpen={setIsSidebarOpen}
                />
              ) : (
                <UserBooks
                  isSidebarOpen={isSidebarOpen}
                  setIsSidebarOpen={setIsSidebarOpen}
                />
              );

            case "Users":
              return user?.role === "Admin" ? (
                <Users
                  isSidebarOpen={isSidebarOpen}
                  setIsSidebarOpen={setIsSidebarOpen}
                />
              ) : null;

            case "Borrow Management":
              return user?.role === "Admin" ? (
                <BorrowRequests
                  isSidebarOpen={isSidebarOpen}
                  setIsSidebarOpen={setIsSidebarOpen}
                />
              ) : null;

            case "My Borrowed Books":
              return user?.role === "User" ? (
                <MyBorrowedBooks
                  isSidebarOpen={isSidebarOpen}
                  setIsSidebarOpen={setIsSidebarOpen}
                />
              ) : null;

            default:
              return user?.role === "User" ? (
                <UserDashboard
                  isSidebarOpen={isSidebarOpen}
                  setIsSidebarOpen={setIsSidebarOpen}
                />
              ) : (
                <AdminDashboard
                  isSidebarOpen={isSidebarOpen}
                  setIsSidebarOpen={setIsSidebarOpen}
                />
              );
          }
        })()}
      </div>
    </>
  );
};

export default Home;
