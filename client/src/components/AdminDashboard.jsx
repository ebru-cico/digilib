import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { useNavigate } from "react-router-dom";
import {
  RiUser3Line,
  RiShieldUserLine,
  RiBookOpenLine,
  RiTimerLine,
  RiAlarmWarningLine,
  RiLoader3Line,
  RiCheckboxCircleLine,
  RiCheckLine,
} from "react-icons/ri";
import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  LineElement,
  PointElement,
  ArcElement,
} from "chart.js";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { fetchAllBooks } from "../store/slices/bookSlice";
import { fetchAllUsers } from "../store/slices/userSlice";
import {
  fetchAllBorrowedBooks,
  sendOverdueNotifications,
  resetBorrowSlice,
} from "../store/slices/borrowSlice";
import Header from "../layout/Header";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  LineElement,
  PointElement,
  ArcElement,
);

const AdminDashboard = ({ isSidebarOpen, setIsSidebarOpen }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user: users } = useSelector((state) => state.user);
  const { books } = useSelector((state) => state.book);
  const { allBorrowedBooks, message, error } = useSelector(
    (state) => state.borrow,
  );
  const [isRefreshing, setIsRefreshing] = useState(false);

  const totalUsers = (users || []).filter(
    (user) => user.role === "User",
  ).length;
  const totalAdmin = (users || []).filter(
    (user) => user.role === "Admin",
  ).length;
  const totalBooks = (books && books.length) || 0;
  const approvedBorrowed = (allBorrowedBooks || []).filter(
    (book) => book.status === "approved" && !book.returnDate,
  );
  const totalBorrowedBooks = approvedBorrowed.length;
  const totalReturnedBooks = (allBorrowedBooks || []).filter(
    (book) => book.status === "approved" && book.returnDate,
  ).length;
  const overdueBooks = (allBorrowedBooks || []).filter(
    (book) =>
      book.status === "approved" &&
      !book.returnDate &&
      new Date(book.dueDate) < new Date(),
  ).length;
  const dueSoonBooks = (allBorrowedBooks || []).filter((book) => {
    if (book.status !== "approved" || book.returnDate) return false;
    const dueDate = new Date(book.dueDate);
    const now = new Date();
    const diffDays = Math.ceil((dueDate - now) / (1000 * 60 * 60 * 24));
    return diffDays >= 0 && diffDays <= 3;
  }).length;
  const pendingRequests = (allBorrowedBooks || []).filter(
    (borrow) => borrow.status === "pending",
  ).length;
  const approvedRequests = (allBorrowedBooks || []).filter(
    (borrow) => borrow.status === "approved",
  ).length;
  const rejectedRequests = (allBorrowedBooks || []).filter(
    (borrow) => borrow.status === "rejected",
  ).length;
  const availableBooks = (books || []).filter(
    (book) => book.availability,
  ).length;

  const latestRequests = (allBorrowedBooks || [])
    .slice()
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 4);

  useEffect(() => {
    if (message) {
      toast.success(message);
      dispatch(resetBorrowSlice());
    }

    if (error) {
      toast.error(error);
      dispatch(resetBorrowSlice());
    }
  }, [dispatch, message, error]);

  const libraryHealthData = {
    labels: ["Available", "Borrowed", "Overdue", "Pending"],
    datasets: [
      {
        data: [
          availableBooks,
          totalBorrowedBooks,
          overdueBooks,
          pendingRequests,
        ],
        backgroundColor: ["#3D3E3E", "#151619", "#dc2626", "#f59e0b"],
        borderWidth: 0,
      },
    ],
  };

  const handleSendNotifications = () => {
    dispatch(sendOverdueNotifications());
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await dispatch(fetchAllUsers());
    await dispatch(fetchAllBooks());
    await dispatch(fetchAllBorrowedBooks());
    setIsRefreshing(false);
  };

  return (
    <>
      <main className="relative flex-1 p-6 pt-28">
        <Header
          isSidebarOpen={isSidebarOpen}
          setIsSidebarOpen={setIsSidebarOpen}
        />

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8 mt-6">
          <section className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.25em] text-slate-500">
                  Admin Control Center
                </p>
                <h2 className="mt-3 text-3xl font-semibold text-slate-900">
                  Keep the library moving
                </h2>
                <p className="mt-2 text-sm text-slate-500 max-w-2xl">
                  Overview of requests, overdue alerts, and library health at a
                  glance.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  onClick={handleRefresh}
                  disabled={isRefreshing}
                  className="rounded-3xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isRefreshing ? "Refreshing..." : "Refresh data"}
                </button>
              </div>
            </div>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-sm text-slate-500">Due soon</p>
                <p className="mt-3 text-3xl font-semibold text-slate-900">
                  {dueSoonBooks}
                </p>
                <p className="mt-2 text-sm text-slate-500">
                  Books due in the next 3 days.
                </p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-sm text-slate-500">Approved requests</p>
                <p className="mt-3 text-3xl font-semibold text-slate-900">
                  {approvedRequests}
                </p>
                <p className="mt-2 text-sm text-slate-500">
                  Requests ready for fulfillment.
                </p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-sm text-slate-500">Rejected requests</p>
                <p className="mt-3 text-3xl font-semibold text-slate-900">
                  {rejectedRequests}
                </p>
                <p className="mt-2 text-sm text-slate-500">
                  Requests declined in the last period.
                </p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-sm text-slate-500">Dashboard uptime</p>
                <p className="mt-3 text-3xl font-semibold text-slate-900">
                  99.9%
                </p>
                <p className="mt-2 text-sm text-slate-500">
                  Your operations are stable.
                </p>
              </div>
            </div>
          </section>
          <section className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-xl font-semibold text-slate-900">
                  Library health
                </h3>
                <p className="text-sm text-slate-500">
                  Borrowing balance and availability.
                </p>
              </div>
            </div>
            <div className="relative flex h-[320px] items-center justify-center">
              <Pie
                data={libraryHealthData}
                options={{
                  cutout: "68%",
                  plugins: {
                    legend: { display: false },
                  },
                }}
                className="max-h-[320px]"
              />
              <div className="absolute text-center">
                <p className="text-sm text-gray-500">Total</p>
                <p className="text-2xl font-semibold text-slate-900">
                  {totalBooks}
                </p>
                <p className="text-sm text-gray-500">Books inventory</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 mt-6 text-sm">
              <div className="flex items-center gap-2 rounded-3xl border border-slate-200 bg-slate-50 p-3">
                <span className="w-3 h-3 rounded-full bg-[#3D3E3E]"></span>
                <span>Available {availableBooks}</span>
              </div>
              <div className="flex items-center gap-2 rounded-3xl border border-slate-200 bg-slate-50 p-3">
                <span className="w-3 h-3 rounded-full bg-[#151619]"></span>
                <span>Borrowed {totalBorrowedBooks}</span>
              </div>
              <div className="flex items-center gap-2 rounded-3xl border border-slate-200 bg-slate-50 p-3">
                <span className="w-3 h-3 rounded-full bg-red-500"></span>
                <span>Overdue {overdueBooks}</span>
              </div>
              <div className="flex items-center gap-2 rounded-3xl border border-slate-200 bg-slate-50 p-3">
                <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
                <span>Pending {pendingRequests}</span>
              </div>
            </div>
          </section>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-slate-500">Total Users</p>
              <p className="mt-4 text-3xl font-bold text-slate-900">
                {totalUsers}
              </p>
            </div>
            <div className="rounded-3xl bg-slate-100 p-4 text-slate-900">
              <RiUser3Line className="w-8 h-8" />
            </div>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-slate-500">Total Admins</p>
              <p className="mt-4 text-3xl font-bold text-slate-900">
                {totalAdmin}
              </p>
            </div>
            <div className="rounded-3xl bg-slate-100 p-4 text-slate-900">
              <RiShieldUserLine className="w-8 h-8" />
            </div>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-slate-500">Total Books</p>
              <p className="mt-4 text-3xl font-bold text-slate-900">
                {totalBooks}
              </p>
            </div>
            <div className="rounded-3xl bg-slate-100 p-4 text-slate-900">
              <RiBookOpenLine className="w-8 h-8" />
            </div>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-slate-500">Borrowed Now</p>
              <p className="mt-4 text-3xl font-bold text-slate-900">
                {totalBorrowedBooks}
              </p>
            </div>
            <div className="rounded-3xl bg-slate-100 p-4 text-slate-900">
              <RiTimerLine className="w-8 h-8" />
            </div>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Overdue Books
              </p>
              <p className="mt-4 text-3xl font-bold text-slate-900">
                {overdueBooks}
              </p>
            </div>
            <div className="rounded-3xl bg-slate-100 p-4 text-slate-900">
              <RiAlarmWarningLine className="w-8 h-8" />
            </div>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Pending Requests
              </p>
              <p className="mt-4 text-3xl font-bold text-slate-900">
                {pendingRequests}
              </p>
            </div>
            <div className="rounded-3xl bg-slate-100 p-4 text-slate-900">
              <RiLoader3Line className="w-8 h-8" />
            </div>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Available Books
              </p>
              <p className="mt-4 text-3xl font-bold text-slate-900">
                {availableBooks}
              </p>
            </div>
            <div className="rounded-3xl bg-slate-100 p-4 text-slate-900">
              <RiCheckboxCircleLine className="w-8 h-8" />
            </div>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Returned Books
              </p>
              <p className="mt-4 text-3xl font-bold text-slate-900">
                {totalReturnedBooks}
              </p>
            </div>
            <div className="rounded-3xl bg-slate-100 p-4 text-slate-900">
              <RiCheckLine className="w-8 h-8" />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
          <section className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-xl font-semibold text-slate-900">
                  Quick actions
                </h3>
                <p className="text-sm text-slate-500">
                  Launch the most-used admin tasks.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                onClick={() => navigate("/borrow-requests")}
                className="rounded-3xl bg-slate-900 px-5 py-4 text-left text-sm font-semibold text-white transition hover:bg-slate-700"
              >
                View borrow requests
              </button>
              <button
                onClick={handleSendNotifications}
                className="rounded-3xl border border-slate-200 bg-white px-5 py-4 text-left text-sm font-semibold text-slate-900 transition hover:bg-slate-50"
              >
                Notify overdue borrowers
              </button>
              <button
                onClick={handleRefresh}
                className="rounded-3xl border border-slate-200 bg-white px-5 py-4 text-left text-sm font-semibold text-slate-900 transition hover:bg-slate-50"
              >
                Refresh library data
              </button>
              <button className="rounded-3xl border border-slate-200 bg-white px-5 py-4 text-left text-sm font-semibold text-slate-900 transition hover:bg-slate-50">
                Open settings panel
              </button>
            </div>
          </section>
          <section className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-xl font-semibold text-slate-900">
                  Latest borrow requests
                </h3>
                <p className="text-sm text-slate-500">
                  Most recent actions from students.
                </p>
              </div>
            </div>
            {latestRequests.length > 0 ? (
              <ul className="space-y-4">
                {latestRequests.map((request) => (
                  <li
                    key={request._id}
                    className="rounded-3xl border border-slate-200 bg-slate-50 p-4"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold text-slate-900">
                          {request.book?.title || "Unknown book"}
                        </p>
                        <p className="text-sm text-slate-500 mt-1">
                          {request.user?.name ||
                            request.user?.email ||
                            "Unknown user"}
                        </p>
                      </div>
                      <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white">
                        {request.status}
                      </span>
                    </div>
                    <p className="mt-3 text-sm text-slate-500">
                      Requested{" "}
                      {new Date(request.createdAt).toLocaleDateString()}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-slate-500">
                No recent borrow requests available.
              </p>
            )}
          </section>
        </div>
      </main>
    </>
  );
};

AdminDashboard.propTypes = {
  isSidebarOpen: PropTypes.bool.isRequired,
  setIsSidebarOpen: PropTypes.func.isRequired,
};

export default AdminDashboard;
