import { useEffect, useState } from "react";
import PropTypes from "prop-types";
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
import { useSelector } from "react-redux";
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

const UserDashboard = ({ isSidebarOpen, setIsSidebarOpen, setSelectedComponent }) => {
  const { userBorrowedBooks } = useSelector((state) => state.borrow);
  const { books } = useSelector((state) => state.book);

  const [totalBorrowedBooks, setTotalBorrowedBooks] = useState(0);
  const [totalReturnedBooks, setTotalReturnedBooks] = useState(0);

  useEffect(() => {
    const borrowed = userBorrowedBooks.filter((book) => !book.returnDate).length;
    const returned = userBorrowedBooks.filter((book) => book.returnDate).length;
    setTotalBorrowedBooks(borrowed);
    setTotalReturnedBooks(returned);
  }, [userBorrowedBooks]);

  const overdueBooks = userBorrowedBooks.filter(
    (book) =>
      !book.returnDate &&
      new Date(book.dueDate) < new Date(),
  ).length;

  const dueSoonBooks = userBorrowedBooks.filter((book) => {
    if (book.returnDate) return false;
    const dueDate = new Date(book.dueDate);
    const now = new Date();
    const diffDays = Math.ceil((dueDate - now) / (1000 * 60 * 60 * 24));
    return diffDays >= 0 && diffDays <= 3;
  }).length;

  const availableBooks = (books || []).filter((book) => book.availability).length;

  const recentBorrows = (userBorrowedBooks || [])
    .slice()
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 4);

  const libraryHealthData = {
    labels: ["Borrowed", "Returned", "Overdue"],
    datasets: [
      {
        data: [totalBorrowedBooks, totalReturnedBooks, overdueBooks],
        backgroundColor: ["#3D3E3E", "#151619", "#dc2626"],
        borderWidth: 0,
      },
    ],
  };

  return (
    <>
      <main className="relative flex-1 p-6 pt-28">
        <Header isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-4 mt-6">
          <section className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200 h-fit">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.25em] text-slate-500">My Library</p>
                <h2 className="mt-3 text-3xl font-semibold text-slate-900">Your reading activity</h2>
                <p className="mt-2 text-sm text-slate-500 max-w-2xl">Track your borrowed books, returns, and library activity.</p>
              </div>
            </div>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-sm text-slate-500">Currently borrowed</p>
                <p className="mt-3 text-3xl font-semibold text-slate-900">{totalBorrowedBooks}</p>
                <p className="mt-2 text-sm text-slate-500">Books in your possession.</p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-sm text-slate-500">Due soon</p>
                <p className="mt-3 text-3xl font-semibold text-slate-900">{dueSoonBooks}</p>
                <p className="mt-2 text-sm text-slate-500">Books due in the next 3 days.</p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-sm text-slate-500">Total returned</p>
                <p className="mt-3 text-3xl font-semibold text-slate-900">{totalReturnedBooks}</p>
                <p className="mt-2 text-sm text-slate-500">Books you have returned.</p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-sm text-slate-500">Overdue books</p>
                <p className="mt-3 text-3xl font-semibold text-slate-900">{overdueBooks}</p>
                <p className="mt-2 text-sm text-slate-500">Books past their due date.</p>
              </div>
            </div>
          </section>

          <section className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-xl font-semibold text-slate-900">Your reading stats</h3>
                <p className="text-sm text-slate-500">Book borrowing distribution.</p>
              </div>
            </div>
            <div className="relative flex h-48 items-center justify-center">
              <Pie
                data={libraryHealthData}
                options={{
                  cutout: "68%",
                  plugins: {
                    legend: { display: false },
                  },
                }}
                className="max-h-48"
              />
              <div className="absolute text-center">
                <p className="text-sm text-gray-500">Total</p>
                <p className="text-2xl font-semibold text-slate-900">{totalBorrowedBooks + totalReturnedBooks}</p>
                <p className="text-sm text-gray-500">Books borrowed</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 mt-6 text-sm">
              <div className="flex items-center gap-2 rounded-3xl border border-slate-200 bg-slate-50 p-3">
                <span className="w-3 h-3 rounded-full bg-[#3D3E3E]"></span>
                <span>Current {totalBorrowedBooks}</span>
              </div>
              <div className="flex items-center gap-2 rounded-3xl border border-slate-200 bg-slate-50 p-3">
                <span className="w-3 h-3 rounded-full bg-[#151619]"></span>
                <span>Returned {totalReturnedBooks}</span>
              </div>
              <div className="flex items-center gap-2 rounded-3xl border border-slate-200 bg-slate-50 p-3 col-span-2">
                <span className="w-3 h-3 rounded-full bg-red-500"></span>
                <span>Overdue {overdueBooks}</span>
              </div>
            </div>
          </section>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">
          <section className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200 h-fit col-span-1">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-xl font-semibold text-slate-900">Quick actions</h3>
                <p className="text-sm text-slate-500">Navigate to key features.</p>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-2">
              <button
                onClick={() => setSelectedComponent("Books")}
                className="rounded-2xl bg-slate-900 px-4 py-3 text-center text-xs font-semibold text-white transition hover:bg-slate-700"
              >
                Browse available books
              </button>
              <button
                onClick={() => setSelectedComponent("My Borrowed Books")}
                className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-center text-xs font-semibold text-slate-900 transition hover:bg-slate-50"
              >
                View my borrowed books
              </button>
              <button
                onClick={() => setSelectedComponent("Books")}
                className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-center text-xs font-semibold text-slate-900 transition hover:bg-slate-50"
              >
                Request a new book
              </button>
            </div>
          </section>

          <section className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200 h-fit col-span-1">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-xl font-semibold text-slate-900">Library availability</h3>
                <p className="text-sm text-slate-500">Available to borrow.</p>
              </div>
            </div>
            <div className="flex items-center justify-center py-8 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="text-center">
                <p className="text-5xl font-bold text-slate-900">{availableBooks}</p>
                <p className="text-xs text-slate-500 mt-2">Books ready</p>
              </div>
            </div>
          </section>

          <section className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200 h-fit col-span-1">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-xl font-semibold text-slate-900">Recent activity</h3>
                <p className="text-sm text-slate-500">Latest borrowing.</p>
              </div>
            </div>
            {recentBorrows.length > 0 ? (
              <ul className="space-y-2">
                {recentBorrows.slice(0, 3).map((borrow) => (
                  <li key={borrow._id} className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold text-slate-900 truncate">{borrow.book?.title || "Unknown book"}</p>
                        <p className="text-xs text-slate-500 mt-1">
                          {borrow.returnDate ? "Returned" : "Active"}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-slate-500">No borrowing activity yet.</p>
            )}
          </section>
        </div>
      </main>
    </>
  );
};

UserDashboard.propTypes = {
  isSidebarOpen: PropTypes.bool.isRequired,
  setIsSidebarOpen: PropTypes.func.isRequired,
  setSelectedComponent: PropTypes.func.isRequired,
};

export default UserDashboard;
