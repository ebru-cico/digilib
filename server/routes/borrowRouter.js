import express from "express";
import {
  borrowedBooks,
  getBorrowedBooksForAdmin,
  recordBorrowedBook,
  returnBorrowBook,
  approveBorrowRequest,
  rejectBorrowRequest,
  getPendingBorrowRequests,
  getUserBorrowRequests,
  notifyOverdueUsers,
  notifyOverdueUser,
} from "../controllers/borrowController.js";
import {
  isAuthenticated,
  isAuthorized,
} from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post(
  "/record-borrow-book/:id",
  isAuthenticated,
  isAuthorized("Admin", "User"),
  recordBorrowedBook
);

router.put(
  "/return-borrowed-book/:bookId",
  isAuthenticated,
  isAuthorized("Admin", "User"),
  returnBorrowBook
);

router.get(
  "/borrowed-books-by-users",
  isAuthenticated,
  isAuthorized("Admin"),
  getBorrowedBooksForAdmin
);

router.get("/my-borrowed-books", isAuthenticated, borrowedBooks);

router.get(
  "/my-borrow-requests",
  isAuthenticated,
  getUserBorrowRequests
);

router.get(
  "/pending-requests",
  isAuthenticated,
  isAuthorized("Admin"),
  getPendingBorrowRequests
);

router.put(
  "/approve-request/:borrowId",
  isAuthenticated,
  isAuthorized("Admin"),
  approveBorrowRequest
);

router.put(
  "/reject-request/:borrowId",
  isAuthenticated,
  isAuthorized("Admin"),
  rejectBorrowRequest
);

router.post(
  "/notify-overdue-users",
  isAuthenticated,
  isAuthorized("Admin"),
  notifyOverdueUsers
);

router.post(
  "/notify-overdue-user/:borrowId",
  isAuthenticated,
  isAuthorized("Admin"),
  notifyOverdueUser,
);

export default router;
