import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { Check, X, Clock, AlertCircle } from "lucide-react";

import {
  fetchAllBorrowedBooks,
  fetchPendingBorrowRequests,
  approveBorrowRequest,
  rejectBorrowRequest,
  resetBorrowSlice,
  sendOverdueNotificationForBorrow,
} from "../store/slices/borrowSlice";
import { toggleReturnBookPopup, showNotificationPopup } from "../store/slices/popUpSlice";
import Header from "../layout/Header";
import ReturnBookPopup from "../popups/ReturnBookPopup";

const BorrowRequests = ({ isSidebarOpen, setIsSidebarOpen }) => {
  const dispatch = useDispatch();
  const { borrowRequests, allBorrowedBooks, message, error } = useSelector(
    (state) => state.borrow
  );
  const { returnBookPopup } = useSelector((state) => state.popup);
  const [processingId, setProcessingId] = useState(null);
  const [borrowedBookId, setBorrowedBookId] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    dispatch(fetchPendingBorrowRequests());
  }, [dispatch]);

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

  const handleNotifyUser = async (borrowId) => {
    setProcessingId(borrowId);
    try {
      await dispatch(sendOverdueNotificationForBorrow(borrowId));
      dispatch(fetchAllBorrowedBooks());
      dispatch(showNotificationPopup());
    } finally {
      setProcessingId(null);
    }
  };

  const handleApprove = async (borrowId) => {
    setProcessingId(borrowId);
    try {
      await dispatch(approveBorrowRequest(borrowId));
    } finally {
      setProcessingId(null);
    }
  };

  const handleReject = async (borrowId) => {
    setProcessingId(borrowId);
    try {
      await dispatch(rejectBorrowRequest(borrowId));
    } finally {
      setProcessingId(null);
    }
  };

  const openReturnBookPopup = (borrow) => {
    const bookId = borrow.book?._id || borrow.book;
    setBorrowedBookId(bookId);
    setEmail(borrow.user?.email || "");
    dispatch(toggleReturnBookPopup());
  };

  const pendingRequests = borrowRequests?.filter(
    (req) => req.status === "pending"
  );

  const currentBorrows = allBorrowedBooks?.filter(
    (b) => b.status === "approved" && !b.returned
  ) || [];

  const now = new Date();
  const overdueBorrows = currentBorrows.filter((b) => new Date(b.dueDate) < now);
  const activeBorrows = currentBorrows.filter((b) => new Date(b.dueDate) >= now);

  const BorrowTable = ({ borrows, title, icon: Icon, iconColor, action }) => (
    <div className="mb-6">
      <div className="flex items-center gap-2 mb-4">
        <Icon className={`${iconColor} w-5 h-5`} />
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        <span className="ml-auto text-sm text-gray-500">({borrows.length})</span>
      </div>

      {borrows.length > 0 ? (
        <div className="overflow-x-auto bg-white rounded-lg shadow-md">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                  User
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                  Book
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                  Borrowed Date
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                  Due Date
                </th>
                {action && (
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                    Action
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              {borrows.map((borrow) => (
                <tr
                  key={borrow._id}
                  className="border-b hover:bg-gray-50 transition"
                >
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {borrow.user?.name || "Unknown"}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {borrow.book?.title || "Unknown"}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {new Date(borrow.borrowDate).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        new Date(borrow.dueDate) < now
                          ? "bg-red-100 text-red-800"
                          : "bg-green-100 text-green-800"
                      }`}
                    >
                      {new Date(borrow.dueDate).toLocaleDateString()}
                    </span>
                  </td>
                  {action && (
                    <td className="px-6 py-4 text-sm">
                      {action(borrow)}
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="text-center py-8 bg-white rounded-lg">
          <p className="text-gray-500">No borrows</p>
        </div>
      )}
    </div>
  );

  return (
    <main className="relative flex-1 p-6 pt-28">
      <Header isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />
      {/* PENDING REQUESTS SECTION */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          Pending Requests
        </h2>

        {pendingRequests && pendingRequests.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                    User
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                    Email
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                    Book
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                    Requested
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {pendingRequests.map((request) => (
                  <tr
                    key={request._id}
                    className="border-b hover:bg-gray-50 transition"
                  >
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {request.user?.name || "Unknown"}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {request.user?.email || "N/A"}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {request.book?.title || "Unknown"}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {new Date(request.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleApprove(request._id)}
                          disabled={processingId === request._id}
                          className="bg-green-500 hover:bg-green-600 disabled:bg-gray-300 text-white px-3 py-1 rounded-md text-xs font-semibold flex items-center gap-1 transition"
                        >
                          <Check size={14} />
                          Approve
                        </button>
                        <button
                          onClick={() => handleReject(request._id)}
                          disabled={processingId === request._id}
                          className="bg-red-500 hover:bg-red-600 disabled:bg-gray-300 text-white px-3 py-1 rounded-md text-xs font-semibold flex items-center gap-1 transition"
                        >
                          <X size={14} />
                          Reject
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-10">
            <p className="text-gray-500">No pending requests</p>
          </div>
        )}
      </div>

      {/* CURRENT BORROWS SECTION */}
      <BorrowTable
        borrows={activeBorrows}
        title="Active Borrows"
        icon={Clock}
        iconColor="text-blue-500"
        action={(borrow) => (
          <button
            type="button"
            disabled={processingId === borrow._id}
            onClick={() => openReturnBookPopup(borrow)}
            className="rounded-full bg-black px-3 py-2 text-xs font-semibold text-white hover:bg-slate-900 disabled:bg-gray-300"
          >
            Return
          </button>
        )}
      />

      {/* OVERDUE BORROWS SECTION */}
      <BorrowTable
        borrows={overdueBorrows}
        title="Overdue Borrows"
        icon={AlertCircle}
        iconColor="text-red-500"
        action={(borrow) => (
          <div className="flex gap-2">
            <button
              type="button"
              disabled={processingId === borrow._id}
              onClick={() => handleNotifyUser(borrow._id)}
              className="rounded-full bg-black px-3 py-2 text-xs font-semibold text-white hover:bg-slate-900 disabled:bg-gray-300"
            >
              Notify User
            </button>
            <button
              type="button"
              disabled={processingId === borrow._id}
              onClick={() => openReturnBookPopup(borrow)}
              className="rounded-full bg-gray-100 px-3 py-2 text-xs font-semibold text-gray-900 hover:bg-gray-200 disabled:bg-gray-300"
            >
              Return
            </button>
          </div>
        )}
      />
      {returnBookPopup && (
        <ReturnBookPopup bookId={borrowedBookId} email={email} />
      )}
    </main>
  );
};

export default BorrowRequests;
