import { useEffect, useState } from "react";
import { BookA, NotebookPen, Trash2, Search } from "lucide-react";
import {
  RiBookShelfLine,
  RiCheckboxCircleLine,
  RiFileList3Line,
} from "react-icons/ri";
import { useDispatch, useSelector } from "react-redux";
import {
  toggleAddBookPopup,
  toggleEditBookPopup,
  toggleRecordBookPopup,
  toggleDeleteBookPopup,
} from "../store/slices/popUpSlice";
import { toast } from "react-toastify";
import { fetchAllBooks, resetBookSlice } from "../store/slices/bookSlice";
import {
  fetchAllBorrowedBooks,
  fetchUserBorrowedBooks,
  resetBorrowSlice,
} from "../store/slices/borrowSlice";
import Header from "../layout/Header";
import AddBookPopup from "../popups/AddBookPopup";
import EditBookPopup from "../popups/EditBookPopup";
import RecordBookPopup from "../popups/RecordBookPopup";
import DeleteBookPopup from "../popups/DeleteBookPopup";

const BookManagement = ({ isSidebarOpen, setIsSidebarOpen }) => {
  const dispatch = useDispatch();

  const { error, message, books } = useSelector((state) => state.book);
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const {
    addBookPopup,
    editBookPopup,
    recordBookPopup,
    deleteBookPopup,
    bookIdToDelete,
  } = useSelector((state) => state.popup);
  const {
    loading: borrowSliceLoading,
    error: borrowSliceError,
    message: borrowSliceMessage,
    allBorrowedBooks,
  } = useSelector((state) => state.borrow);

  const [borrowBookId, setBorrowBookId] = useState("");
  const [searchedKeyword, setSearchedKeyword] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(5);

  const openEditPopup = (id) => {
    const book = books.find((book) => book._id === id);
    dispatch(toggleEditBookPopup(book));
  };

  const openRecordBookPopup = (bookId) => {
    setBorrowBookId(bookId);
    dispatch(toggleRecordBookPopup());
  };

  useEffect(() => {
    dispatch(fetchAllBooks());
    if (isAuthenticated) {
      dispatch(fetchUserBorrowedBooks());
    }
    dispatch(fetchAllBorrowedBooks());
  }, [dispatch, isAuthenticated]);

  useEffect(() => {
    if (message || borrowSliceMessage) {
      toast.success(message || borrowSliceMessage);
      dispatch(fetchAllBooks());
      dispatch(fetchAllBorrowedBooks());
      if (isAuthenticated) {
        dispatch(fetchUserBorrowedBooks());
      }
      dispatch(resetBookSlice());
      dispatch(resetBorrowSlice());
    }
    if (error || borrowSliceError) {
      toast.error(error || borrowSliceError);
      dispatch(resetBookSlice());
      dispatch(resetBorrowSlice());
    }
  }, [
    dispatch,
    message,
    error,
    borrowSliceMessage,
    borrowSliceLoading,
    borrowSliceError,
    isAuthenticated,
  ]);

  const handleSearch = (e) => {
    setSearchedKeyword(e.target.value.toLowerCase());
    setCurrentPage(1);
  };

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(searchedKeyword),
  );

  const totalTitles = books.length;
  const availableBooks = books.filter((book) => book.availability).length;

  const unreturnedBooks =
    allBorrowedBooks && Array.isArray(allBorrowedBooks)
      ? allBorrowedBooks.filter((b) => b.returnDate === null)
      : [];
  const borrowedBooks = unreturnedBooks.length;

  const totalPages = Math.ceil(filteredBooks.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedBooks = filteredBooks.slice(startIndex, endIndex);

  return (
    <>
      <main className="relative flex-1 p-6 pt-28">
        <Header isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {/* Total Titles */}
          <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm mb-1">Total Titles</p>
                <p className="text-3xl font-bold text-gray-900">
                  {totalTitles.toLocaleString()}
                </p>
              </div>
              <RiBookShelfLine className="text-blue-500 text-3xl" />
            </div>
          </div>

          {/* Available */}
          <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-gray-400">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm mb-1">Available</p>
                <p className="text-3xl font-bold text-gray-900">
                  {availableBooks.toLocaleString()}
                </p>
              </div>
              <RiCheckboxCircleLine className="text-green text-3xl" />
            </div>
          </div>

          {/* Currently Borrowed */}
          <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-orange-400">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm mb-1">Currently Borrowed</p>
                <p className="text-3xl font-bold text-gray-900">
                  {borrowedBooks.toLocaleString()}
                </p>
              </div>
              <RiFileList3Line className="text-orange-400 text-3xl" />
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-col gap-3 md:flex-row md:justify-between md:items-center mb-6">
          <div className="flex flex-col gap-3 md:flex-row md:items-center gap-4">
            <div className="relative">
              <Search
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={18}
              />
              <input
                type="text"
                placeholder="Search catalog..."
                value={searchedKeyword}
                onChange={handleSearch}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-md text-sm"
              />
            </div>
          </div>

          {isAuthenticated && user?.role === "Admin" && (
            <button
              onClick={() => dispatch(toggleAddBookPopup())}
              className="relative pl-14 flex gap-4 justify-center items-center py-2 px-4 bg-black text-white rounded-md hover:bg-gray-800 transition"
            >
              <span className="bg-white flex justify-center items-center overflow-hidden rounded-full text-black w-[25px] h-[25px] text-[27px] absolute left-5">
                +
              </span>
              Add New Book
            </button>
          )}
        </div>

        {/* Table */}
        {books && books.length > 0 ? (
          <>
            <div className="overflow-auto bg-white rounded-md shadow-lg">
              <table className="min-w-full border-collapse">
                <thead>
                  <tr className="bg-gray-100 border-b border-gray-200">
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                      ID
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                      Name
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                      Author
                    </th>
                    {isAuthenticated && user?.role === "Admin" && (
                      <>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                          ISBN
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                          Category
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                          Year
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                          Quantity
                        </th>
                      </>
                    )}
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                      Availability
                    </th>
                    {isAuthenticated && user?.role === "Admin" && (
                      <th className="px-6 py-3 text-center text-xs font-semibold text-gray-700 uppercase">
                        Actions
                      </th>
                    )}
                  </tr>
                </thead>
                <tbody>
                  {paginatedBooks.map((book, index) => (
                    <tr
                      key={book._id}
                      className="border-b border-gray-200 hover:bg-gray-50 transition"
                    >
                      <td className="px-6 py-4 text-sm text-gray-900">
                        {String.fromCharCode(66, 75)} -{" "}
                        {String(index + startIndex + 1).padStart(3, "0")}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900 font-medium">
                        {book.title}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {book.author}
                      </td>
                      {isAuthenticated && user?.role === "Admin" && (
                        <>
                          <td className="px-6 py-4 text-sm text-gray-900">
                            {book.isbn}
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-900">
                            {book.category}
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-900">
                            {book.publishYear}
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-900">
                            {book.quantity}
                          </td>
                        </>
                      )}
                      <td className="px-6 py-4 text-sm">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            book.availability
                              ? "bg-green-100 text-green-800"
                              : "bg-yellow-100 text-yellow-800"
                          }`}
                        >
                          {book.availability ? "Available" : "All Borrowed"}
                        </span>
                      </td>
                      {isAuthenticated && user?.role === "Admin" && (
                        <td className="px-6 py-4 flex space-x-3 justify-center">
                          <button
                            onClick={() => openEditPopup(book._id)}
                            className="text-blue-500 hover:text-blue-700 transition"
                          >
                            <BookA size={18} />
                          </button>
                          <button
                            onClick={() => openRecordBookPopup(book._id)}
                            className="text-green-500 hover:text-green-700 transition"
                          >
                            <NotebookPen size={18} />
                          </button>
                          <button
                            className="text-red-500 hover:text-red-700 transition"
                            onClick={() =>
                              dispatch(toggleDeleteBookPopup(book._id))
                            }
                          >
                            <Trash2 size={18} />
                          </button>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <p className="text-sm text-gray-600">
                Showing {startIndex + 1} to{" "}
                {Math.min(endIndex, filteredBooks.length)} of{" "}
                {filteredBooks.length.toLocaleString()} results
              </p>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="px-3 py-2 border border-gray-300 rounded-md text-sm hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous
                </button>
                <div className="flex gap-1">
                  {Array.from({ length: totalPages }, (_, i) => i + 1)
                    .slice(
                      Math.max(0, currentPage - 2),
                      Math.min(totalPages, currentPage + 1),
                    )
                    .map((page) => (
                      <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`px-3 py-2 rounded-md text-sm ${
                          currentPage === page
                            ? "bg-black text-white"
                            : "border border-gray-300 hover:bg-gray-50"
                        }`}
                      >
                        {page}
                      </button>
                    ))}
                </div>
                <button
                  onClick={() =>
                    setCurrentPage(Math.min(totalPages, currentPage + 1))
                  }
                  disabled={currentPage === totalPages}
                  className="px-3 py-2 border border-gray-300 rounded-md text-sm hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <p className="text-xl text-gray-600 font-medium">No books found.</p>
          </div>
        )}
      </main>
      {addBookPopup && <AddBookPopup />}
      {editBookPopup && <EditBookPopup />}
      {recordBookPopup && <RecordBookPopup bookId={borrowBookId} />}
      {deleteBookPopup && <DeleteBookPopup bookId={bookIdToDelete} />}
    </>
  );
};

export default BookManagement;
