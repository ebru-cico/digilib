import { useEffect } from "react";
import logoWithTitle from "../assets-2/logo-with-title.png";
import closeIcon from "../assets/close-square.png";
import {
  RiAdminFill,
  RiDashboardLine,
  RiBookOpenLine,
  RiFolderChartLine,
  RiUser3Line,
  RiSettings3Line,
  RiLogoutBoxRLine,
} from "react-icons/ri";
import { useDispatch, useSelector } from "react-redux";
import { logout, resetAuthSlice } from "../store/slices/authSlice";
import {
  toggleAddNewAdminPopup,
  toggleSettingPopup,
} from "../store/slices/popUpSlice";
import { toast } from "react-toastify";
import AddNewAdmin from "../popups/AddNewAdmin";
import SettingPopup from "../popups/SettingPopup";

const SideBar = ({
  isSidebarOpen,
  setIsSidebarOpen,
  selectedComponent,
  setSelectedComponent,
}) => {
  const dispatch = useDispatch();
  const { addNewAdminPopup, settingPopup } = useSelector(
    (state) => state.popup,
  );

  const { loading, error, message, isAuthenticated, user } = useSelector(
    (state) => state.auth,
  );

  const handleLogout = () => {
    dispatch(logout());
  };

  const handleNavigation = (component) => {
    setSelectedComponent(component);
    setIsSidebarOpen(false);
  };

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(resetAuthSlice());
    }
    if (message) {
      toast.success(message);
      dispatch(resetAuthSlice());
    }
  }, [dispatch, isAuthenticated, error, loading, message]);

  return (
    <>
      <aside
        className={`${
          isSidebarOpen ? "left-0" : "-left-full"
        } z-10 transition-all duration-700 md:relative md:left-0 flex w-64 bg-white text-slate-900 flex-col h-full border-r border-slate-200`}
        style={{ position: "fixed" }}
      >
        <div className="px-6 pt-8 pb-6">
          <img src={logoWithTitle} alt="Libris Logo" className="h-10 w-auto" />
        </div>

        <div className="px-6 pb-6 border-b border-slate-200">
          <p className="text-[11px] uppercase tracking-[0.25em] text-slate-900 mb-4">
            Menu
          </p>
          <nav className="space-y-2">
            <button
              onClick={() => handleNavigation("Dashboard")}
              className={`w-full flex items-center gap-3 rounded-3xl px-4 py-3 text-left transition ${
                selectedComponent === "Dashboard"
                  ? "bg-slate-100 text-slate-900 font-semibold"
                  : "text-slate-900 hover:bg-slate-100"
              }`}
            >
              <RiDashboardLine className="w-5 h-5" />
              <span>
                {user?.role === "User" ? "User Dashboard" : "Admin Dashboard"}
              </span>
            </button>
            <button
              onClick={() => handleNavigation("Books")}
              className={`w-full flex items-center gap-3 rounded-3xl px-4 py-3 text-left transition ${
                selectedComponent === "Books"
                  ? "bg-slate-100 text-slate-900 font-semibold"
                  : "text-slate-900 hover:bg-slate-100"
              }`}
            >
              <RiBookOpenLine className="w-5 h-5" />
              <span>Book Management</span>
            </button>
            {isAuthenticated && user?.role === "Admin" && (
              <>
                <button
                  onClick={() => handleNavigation("Users")}
                  className={`w-full flex items-center gap-3 rounded-3xl px-4 py-3 text-left transition ${
                    selectedComponent === "Users"
                      ? "bg-slate-100 text-slate-900 font-semibold"
                      : "text-slate-900 hover:bg-slate-100"
                  }`}
                >
                  <RiUser3Line className="w-5 h-5" />
                  <span>Users</span>
                </button>
                <button
                  onClick={() => handleNavigation("Borrow Management")}
                  className={`w-full flex items-center gap-3 rounded-3xl px-4 py-3 text-left transition ${
                    selectedComponent === "Borrow Management"
                      ? "bg-slate-100 text-slate-900 font-semibold"
                      : "text-slate-900 hover:bg-slate-100"
                  }`}
                >
                  <RiBookOpenLine className="w-5 h-5" />
                  <span>Borrow Management</span>
                </button>
              </>
            )}
            {isAuthenticated && user?.role === "User" && (
              <button
                onClick={() => handleNavigation("My Borrowed Books")}
                className={`w-full flex items-center gap-3 rounded-3xl px-4 py-3 text-left transition ${
                  selectedComponent === "My Borrowed Books"
                    ? "bg-slate-100 text-slate-900 font-semibold"
                    : "text-slate-900 hover:bg-slate-100"
                }`}
              >
                <RiFolderChartLine className="w-5 h-5" />
                <span>My Borrowed Books</span>
              </button>
            )}
          </nav>
        </div>

        <div className={`px-6 py-6 flex-1 ${user?.role === "User" ? "md:hidden" : ""}`}>
          <p className="text-[11px] uppercase tracking-[0.25em] text-slate-900 mb-4">
            System
          </p>
          {isAuthenticated && user?.role === "Admin" && (
            <button
              className="w-full flex items-center gap-3 rounded-3xl px-4 py-3 text-slate-900 hover:bg-slate-100 transition"
              onClick={() => dispatch(toggleAddNewAdminPopup())}
            >
              <RiAdminFill className="w-5 h-5" />
              <span>Add New Admin</span>
            </button>
          )}
          <button
            className="w-full block md:hidden flex items-center gap-3 rounded-3xl px-4 py-3 text-slate-900 hover:bg-slate-100 transition mb-2"
            onClick={() => dispatch(toggleSettingPopup())}
          >
            <RiSettings3Line className="w-5 h-5" />
            <span>Settings</span>
          </button>
        </div>

        <div className="px-6 pb-8 mt-auto">
          <button
            className="w-full inline-flex items-center justify-center gap-3 rounded-3xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-100 transition"
            onClick={handleLogout}
          >
            <RiLogoutBoxRLine className="w-4 h-4" />
            <span>Log Out</span>
          </button>
        </div>

        <img
          src={closeIcon}
          alt="closeIcon"
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="h-fit w-fit absolute top-4 right-4 block md:hidden"
        />
      </aside>
      {addNewAdminPopup && <AddNewAdmin />}
      {settingPopup && <SettingPopup />}
    </>
  );
};

export default SideBar;
