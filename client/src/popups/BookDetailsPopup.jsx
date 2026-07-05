import { useDispatch, useSelector } from "react-redux";
import { X, BookOpen, User, Barcode, Tag, Calendar, Copy, CheckCircle, AlertCircle } from "lucide-react";
import { toggleBookDetailsPopup } from "../store/slices/popUpSlice";

const BookDetailsPopup = () => {
  const dispatch = useDispatch();
  const { selectedBook } = useSelector((state) => state.popup);

  const handleClose = () => {
    dispatch(toggleBookDetailsPopup());
  };

  if (!selectedBook) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 p-5 flex items-center justify-center z-50">
        <div className="w-11/12 bg-white rounded-xl shadow-2xl sm:w-1/2 lg:w-2/5 max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="bg-black px-6 py-8 flex justify-between items-start">
            <div>
              <h3 className="text-3xl font-bold text-white mb-2">{selectedBook.title}</h3>
              <div className="flex items-center gap-2 text-gray-300">
                <User size={16} />
                <span className="text-sm">{selectedBook.author}</span>
              </div>
            </div>
            <button
              onClick={handleClose}
              className="text-white hover:bg-white hover:bg-opacity-20 p-2 rounded-lg transition"
            >
              <X size={24} />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 space-y-5">
            {/* Availability Badge */}
            <div className="flex items-center gap-3">
              {selectedBook.availability ? (
                <div className="flex items-center gap-2 bg-gray-200 px-4 py-2 rounded-lg">
                  <CheckCircle size={18} className="text-black" />
                  <span className="font-semibold text-black">Available</span>
                </div>
              ) : (
                <div className="flex items-center gap-2 bg-gray-400 px-4 py-2 rounded-lg">
                  <AlertCircle size={18} className="text-white" />
                  <span className="font-semibold text-white">Not Available</span>
                </div>
              )}
              <div className="bg-gray-300 px-4 py-2 rounded-lg">
                <span className="font-semibold text-black">{selectedBook.quantity} copies</span>
              </div>
            </div>

            {/* Two Column Layout */}
            <div className="grid grid-cols-2 gap-4">
              {/* ISBN */}
              <div className="bg-gray-100 p-4 rounded-lg border border-gray-300">
                <div className="flex items-center gap-2 mb-2">
                  <Barcode size={18} className="text-black" />
                  <label className="text-xs font-semibold text-black uppercase tracking-wide">ISBN</label>
                </div>
                <p className="text-sm font-mono text-gray-900 break-all">{selectedBook.isbn}</p>
              </div>

              {/* Category */}
              <div className="bg-gray-100 p-4 rounded-lg border border-gray-300">
                <div className="flex items-center gap-2 mb-2">
                  <Tag size={18} className="text-black" />
                  <label className="text-xs font-semibold text-black uppercase tracking-wide">Category</label>
                </div>
                <p className="text-sm font-semibold text-gray-900">{selectedBook.category}</p>
              </div>

              {/* Publish Year */}
              <div className="bg-gray-100 p-4 rounded-lg border border-gray-300">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar size={18} className="text-black" />
                  <label className="text-xs font-semibold text-black uppercase tracking-wide">Year</label>
                </div>
                <p className="text-sm font-semibold text-gray-900">{selectedBook.publishYear}</p>
              </div>

              {/* Copies */}
              <div className="bg-gray-100 p-4 rounded-lg border border-gray-300">
                <div className="flex items-center gap-2 mb-2">
                  <Copy size={18} className="text-black" />
                  <label className="text-xs font-semibold text-black uppercase tracking-wide">Total Copies</label>
                </div>
                <p className="text-sm font-semibold text-gray-900">{selectedBook.quantity}</p>
              </div>
            </div>

            {/* Description */}
            <div className="bg-gray-100 p-5 rounded-lg border border-gray-300">
              <div className="flex items-center gap-2 mb-3">
                <BookOpen size={18} className="text-black" />
                <label className="text-sm font-bold text-black">About This Book</label>
              </div>
              <p className="text-sm text-gray-800 leading-relaxed">
                {selectedBook.description}
              </p>
            </div>

            {/* Footer Button */}
            <div className="pt-4">
              <button
                onClick={handleClose}
                className="w-full bg-black hover:bg-gray-900 text-white font-semibold py-3 px-4 rounded-lg transition transform hover:scale-105 active:scale-95 shadow-lg"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default BookDetailsPopup;
