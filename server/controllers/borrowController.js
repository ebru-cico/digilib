import { catchAsyncErrors } from "../middlewares/catchAsyncErrors.js";
import ErrorHandler from "../middlewares/errorMiddlewares.js";
import { Borrow } from "../models/borrowModel.js";
import { Book } from "../models/bookModel.js";
import { User } from "../models/userModel.js";
import { finalizeBorrow } from "../services/borrowService.js";
import {
  sendOverdueNotifications,
  sendOverdueNotificationForBorrow,
} from "../services/notifyUsers.js";

export const recordBorrowedBook = catchAsyncErrors(async (req, res, next) => {
  const { id } = req.params;
  const { email } = req.body;

  const [book, user] = await Promise.all([
    Book.findById(id),
    User.findOne({ email: email.trim() }),
  ]);

  if (!book) {
    return next(new ErrorHandler("Book not found.", 404));
  }
  if (!user) {
    return next(new ErrorHandler("User not found.", 404));
  }

  if (book.quantity === 0) {
    return next(new ErrorHandler("Book not available", 400));
  }
  const isAlreadyBorrowed = user.borrowedBooks.find(
    (b) => b.bookId.toString() === id && b.returned === false,
  );
  if (isAlreadyBorrowed) {
    return next(new ErrorHandler("Book already borrowed.", 400));
  }

  await Borrow.create({
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
    },
    book: book._id,
    status: "pending",
  });
  res.status(200).json({
    success: true,
    message: "Borrowed book recorded successfully.",
  });
});

export const returnBorrowBook = catchAsyncErrors(async (req, res, next) => {
  const { bookId } = req.params;
  const { email } = req.body;

  const [book, user] = await Promise.all([
    Book.findById(bookId),
    User.findOne({ email: email.trim() }),
  ]);

  if (!book) {
    return next(new ErrorHandler("Book not found.", 404));
  }
  if (!user) {
    return next(new ErrorHandler("User not found.", 404));
  }

  const borrowedBook = user.borrowedBooks.find(
    (b) => b.bookId.toString() === bookId && b.returned === false,
  );
  if (!borrowedBook) {
    return next(new ErrorHandler("You have not borrowed this book.", 400));
  }
  borrowedBook.returned = true;
  await user.save();

  book.quantity += 1;
  book.availability = book.quantity > 0;
  await book.save();

  const borrow = await Borrow.findOne({
    book: bookId,
    "user.email": email,
    returnDate: null,
  });

  if (!borrow) {
    return next(new ErrorHandler("You have not borrowed this book.", 400));
  }
  borrow.returnDate = new Date();
  borrow.returned = true;
  await borrow.save();

  const message = "The book has been returned successfully.";

  res.status(200).json({
    success: true,
    message,
  });
});

export const borrowedBooks = catchAsyncErrors(async (req, res, next) => {
  const { borrowedBooks } = req.user;
  res.status(200).json({
    success: true,
    borrowedBooks,
  });
});

export const getBorrowedBooksForAdmin = catchAsyncErrors(
  async (req, res, next) => {
    const borrowedBooks = await Borrow.find()
      .populate("book", "title author")
      .lean();
    res.status(200).json({
      success: true,
      borrowedBooks,
    });
  },
);

export const approveBorrowRequest = catchAsyncErrors(async (req, res, next) => {
  const { borrowId } = req.params;

  const borrow = await Borrow.findById(borrowId);
  if (!borrow) return next(new ErrorHandler("Request not found", 404));

  const user = await User.findById(borrow.user.id);
  const book = await Book.findById(borrow.book);

  if (!user || !book) {
    return next(new ErrorHandler("User or book not found", 404));
  }

  if (borrow.status !== "pending") {
    return next(new ErrorHandler("Already processed", 400));
  }

  // Calculate due date: 14 days from approval
  const dueDate = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000);

  await finalizeBorrow({
    user,
    book,
    dueDate,
  });

  borrow.dueDate = dueDate;
  borrow.status = "approved";
  await borrow.save();

  res.status(200).json({
    success: true,
    message: "Request approved successfully",
  });
});

export const rejectBorrowRequest = catchAsyncErrors(async (req, res, next) => {
  const { borrowId } = req.params;

  const borrow = await Borrow.findById(borrowId);
  if (!borrow) return next(new ErrorHandler("Request not found", 404));

  if (borrow.status !== "pending") {
    return next(new ErrorHandler("Already processed", 400));
  }

  borrow.status = "rejected";
  await borrow.save();

  res.status(200).json({
    success: true,
    message: "Request rejected successfully",
  });
});

export const getPendingBorrowRequests = catchAsyncErrors(
  async (req, res, next) => {
    const borrowRequests = await Borrow.find({ status: "pending" })
      .populate("book", "title author")
      .lean();

    res.status(200).json({
      success: true,
      borrowRequests,
    });
  },
);

export const getUserBorrowRequests = catchAsyncErrors(
  async (req, res, next) => {
    const userEmail = req.user.email;

    const borrowRequests = await Borrow.find({ "user.email": userEmail })
      .populate("book", "title author")
      .lean();

    res.status(200).json({
      success: true,
      borrowRequests,
    });
  },
);

export const notifyOverdueUsers = catchAsyncErrors(async (req, res, next) => {
  try {
    const count = await sendOverdueNotifications();
    res.status(200).json({
      success: true,
      message: `Sent overdue notifications to ${count} user(s).`,
      count,
    });
  } catch (error) {
    return next(
      new ErrorHandler(error.message || "Could not send overdue notifications", 500),
    );
  }
});

export const notifyOverdueUser = catchAsyncErrors(async (req, res, next) => {
  try {
    const { borrowId } = req.params;
    const count = await sendOverdueNotificationForBorrow(borrowId);
    res.status(200).json({
      success: true,
      message: `Sent overdue notification to the user.`,
      count,
    });
  } catch (error) {
    return next(
      new ErrorHandler(error.message || "Could not send overdue notification", 500),
    );
  }
});
