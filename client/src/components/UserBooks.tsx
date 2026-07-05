import { useEffect, useState } from "react";
import { Search, Info } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

import { fetchAllBooks } from "../store/slices/bookSlice";
import {
  recordBorrowBook,
  resetBorrowSlice,
  fetchUserBorrowedBooks,
  fetchBorrowRequests,
} from "../store/slices/borrowSlice";
import { toggleBookDetailsPopup } from "../store/slices/popUpSlice";

import Header from "../layout/Header";
import BookDetailsPopup from "../popups/BookDetailsPopup";

const UserBooks = ({ isSidebarOpen, setIsSidebarOpen }) => {
  const dispatch = useDispatch<any>();

  const { books } = useSelector((state: any) => state.book);
  const { isAuthenticated, user } = useSelector((state: any) => state.auth);
  const { message, error, userBorrowedBooks, borrowRequests } = useSelector(
    (state: any) => state.borrow,
  );
  const { bookDetailsPopup } = useSelector((state: any) => state.popup);

  const [search, setSearch] = useState("");
  const [loadingBookId, setLoadingBookId] = useState<string | null>(null);

  useEffect(() => {
    dispatch(fetchAllBooks());

    if (isAuthenticated) {
      dispatch(fetchUserBorrowedBooks());
      dispatch(fetchBorrowRequests());
    }
  }, [dispatch, isAuthenticated]);

  useEffect(() => {
    if (message) {
      toast.success(message);
      dispatch(resetBorrowSlice());
    }

    if (error) {
      toast.error(error);
      dispatch(resetBorrowSlice());
    }
  }, [message, error, dispatch]);

  const filteredBooks =
    books?.filter((book: any) =>
      book.title.toLowerCase().includes(search.toLowerCase()),
    ) || [];

  const getRequestStatus = (bookId: string) => {
    const request = borrowRequests?.find(
      (r: any) => r.book?._id === bookId || r.book === bookId,
    );
    return request?.status || null;
  };

  const isBorrowed = (bookId: string) => {
    return userBorrowedBooks?.some(
      (b: any) => b.bookId === bookId && !b.returned,
    );
  };

  const handleBorrow = async (bookId: string) => {
    if (!user?.email) {
      toast.error("User email not found");
      return;
    }

    setLoadingBookId(bookId);

    try {
      await dispatch(
        recordBorrowBook({
          bookId,
          email: user.email,
        }),
      );
    } finally {
      setLoadingBookId(null);
    }
  };

  return (
    <main className="relative flex-1 p-6 pt-28">
      <Header
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
      />

      {/* HEADER */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Books Catalog</h1>
        <p className="text-gray-500 text-sm">
          Browse and request books from the library
        </p>
      </div>

      {/* SEARCH */}
      <div className="relative mb-6 max-w-md">
        <Search className="absolute left-3 top-3 text-gray-400" size={18} />
        <input
          type="text"
          placeholder="Search books..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-black"
        />
      </div>

      {/* BOOKS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredBooks.map((book: any) => {
          const requestStatus = getRequestStatus(book._id);
          const borrowed = isBorrowed(book._id);
          const loading = loadingBookId === book._id;
          const isPending = requestStatus === "pending";
          const isApproved = requestStatus === "approved";
          const isRejected = requestStatus === "rejected";

          return (
            <div
              key={book._id}
              className="bg-white rounded-lg shadow-md p-5 border hover:shadow-lg transition relative"
            >
              {/* Info Button - Top Right */}
              <button
                onClick={() => dispatch(toggleBookDetailsPopup(book))}
                className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 hover:bg-gray-100 p-2 rounded-full transition"
                title="View details"
              >
                <Info size={20} />
              </button>

              <h2 className="text-lg font-bold text-gray-900">{book.title}</h2>

              <p className="text-sm text-gray-600">{book.author}</p>

              {/* STATUS */}
              <div className="mt-2">
                {isPending ? (
                  <span className="text-xs px-2 py-1 rounded-full bg-yellow-100 text-yellow-800 font-semibold">
                    Request Pending
                  </span>
                ) : isApproved && borrowed ? (
                  <span className="text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-800 font-semibold">
                    Currently Borrowed
                  </span>
                ) : isRejected ? (
                  <span className="text-xs px-2 py-1 rounded-full bg-red-100 text-red-800 font-semibold">
                    Request Declined
                  </span>
                ) : book.availability ? (
                  <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-800 font-semibold">
                    Available
                  </span>
                ) : (
                  <span className="text-xs px-2 py-1 rounded-full bg-red-100 text-red-800 font-semibold">
                    Not Available
                  </span>
                )}
              </div>

              {/* BUTTON */}
              <button
                disabled={
                  !isAuthenticated ||
                  isPending ||
                  (isApproved && borrowed) ||
                  loading
                }
                onClick={() => handleBorrow(book._id)}
                className={`w-full mt-3 py-2 rounded-md text-sm font-semibold transition ${
                  !isAuthenticated || isPending || (isApproved && borrowed)
                    ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                    : "bg-black text-white hover:bg-gray-800"
                }`}
              >
                {loading
                  ? "Requesting..."
                  : isPending
                    ? "Request Pending"
                    : isApproved && borrowed
                      ? "Currently Borrowed"
                      : isRejected
                        ? "Request Declined"
                        : "Request Borrow"}
              </button>
            </div>
          );
        })}
      </div>

      {/* EMPTY STATE */}
      {filteredBooks.length === 0 && (
        <p className="text-center text-gray-500 mt-10">No books found.</p>
      )}

      {bookDetailsPopup && <BookDetailsPopup />}
    </main>
  );
};

export default UserBooks;
