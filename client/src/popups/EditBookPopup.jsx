import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateBook, fetchAllBooks, resetBookSlice } from "../store/slices/bookSlice";
import { toggleEditBookPopup } from "../store/slices/popUpSlice";

const EditBookPopup = () => {
  const dispatch = useDispatch();
  const { selectedBook } = useSelector((state) => state.popup);
  const { message } = useSelector((state) => state.book);

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [quantity, setQuantity] = useState("");
  const [description, setDescription] = useState("");
  const [isbn, setIsbn] = useState("");
  const [category, setCategory] = useState("");
  const [publishYear, setPublishYear] = useState("");

  useEffect(() => {
    if (selectedBook) {
      setTitle(selectedBook.title || "");
      setAuthor(selectedBook.author || "");
      setQuantity(selectedBook.quantity || "");
      setDescription(selectedBook.description || "");
      setIsbn(selectedBook.isbn || "");
      setCategory(selectedBook.category || "");
      setPublishYear(selectedBook.publishYear || "");
    }
  }, [selectedBook]);

  useEffect(() => {
    if (message) {
      dispatch(toggleEditBookPopup());
      dispatch(resetBookSlice());
    }
  }, [message, dispatch]);

  const handleUpdateBook = (e) => {
    e.preventDefault();
    if (!selectedBook?._id) return;

    const formData = new FormData();
    formData.append("title", title);
    formData.append("author", author);
    formData.append("quantity", quantity);
    formData.append("description", description);
    formData.append("isbn", isbn);
    formData.append("category", category);
    formData.append("publishYear", publishYear);
    dispatch(updateBook({ id: selectedBook._id, data: formData }));
    dispatch(fetchAllBooks());
  };

  const handleClose = () => {
    dispatch(toggleEditBookPopup());
  };

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 p-5 flex items-center justify-center z-50">
        <div className="w-11/12 bg-white rounded-lg shadow-lg sm:w-1/2 lg:w-1/3">
          <div className="p-6">
            <h3 className="text-xl font-bold mb-4">Edit Book</h3>
            <form onSubmit={handleUpdateBook}>
              <div className="mb-4">
                <label className="block text-gray-900 font-medium">
                  Book Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Book Title"
                  className="w-full px-4 py-2 border border-black rounded-md"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-900 font-medium">
                  Author
                </label>
                <input
                  type="text"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="Book Author"
                  className="w-full px-4 py-2 border border-black rounded-md"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-900 font-medium">
                  Quantity
                </label>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder="Quantity"
                  className="w-full px-4 py-2 border border-black rounded-md"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-900 font-medium">
                  Description
                </label>
                <textarea
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Book Description"
                  rows={4}
                  className="w-full px-4 py-2 border border-black rounded-md resize-none"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-900 font-medium">
                  ISBN
                </label>
                <input
                  type="text"
                  value={isbn}
                  onChange={(e) => setIsbn(e.target.value)}
                  placeholder="ISBN"
                  className="w-full px-4 py-2 border border-black rounded-md"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-900 font-medium">
                  Category
                </label>
                <input
                  type="text"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  placeholder="Book Category"
                  className="w-full px-4 py-2 border border-black rounded-md"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-900 font-medium">
                  Publish Year
                </label>
                <input
                  type="number"
                  value={publishYear}
                  onChange={(e) => setPublishYear(e.target.value)}
                  placeholder="Publish Year"
                  className="w-full px-4 py-2 border border-black rounded-md"
                  required
                />
              </div>
              <div className="flex gap-4">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition"
                >
                  Update Book
                </button>
                <button
                  type="button"
                  onClick={handleClose}
                  className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-900 font-medium py-2 px-4 rounded-md transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default EditBookPopup;
