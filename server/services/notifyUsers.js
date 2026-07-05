import cron from "node-cron";
import { Borrow } from "../models/borrowModel.js";
import { sendEmail } from "../utils/sendEmail.js";

export const sendOverdueNotifications = async () => {
  const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
  const overdueBorrows = await Borrow.find({
    dueDate: { $lt: oneDayAgo },
    returnDate: null,
    status: "approved",
    notified: false,
  });

  let count = 0;
  for (const borrow of overdueBorrows) {
    if (borrow.user?.email) {
      await sendEmail({
        email: borrow.user.email,
        subject: "Book Return Reminder",
        message: `Hello ${borrow.user.name},\n\nThis is a reminder that the book you borrowed is overdue. Please return the book to the library as soon as possible.\n\nThank you.`,
      });
      borrow.notified = true;
      await borrow.save();
      console.log(`Email sent to ${borrow.user.email}`);
      count += 1;
    }
  }
  return count;
};

export const sendOverdueNotificationForBorrow = async (borrowId) => {
  const borrow = await Borrow.findById(borrowId);
  if (!borrow) {
    throw new Error("Borrow request not found.");
  }
  if (borrow.returnDate) {
    throw new Error("Borrow already returned.");
  }
  if (borrow.status !== "approved") {
    throw new Error("Borrow is not approved.");
  }
  if (!borrow.dueDate || new Date(borrow.dueDate) >= new Date()) {
    throw new Error("Borrow is not overdue yet.");
  }
  if (!borrow.user?.email) {
    throw new Error("No email found for the borrower.");
  }

  await sendEmail({
    email: borrow.user.email,
    subject: "Book Return Reminder",
    message: `Hello ${borrow.user.name},\n\nThis is a reminder that the book you borrowed is overdue. Please return the book to the library as soon as possible.\n\nThank you.`,
  });
  borrow.notified = true;
  await borrow.save();
  return 1;
};

export const notifyUsers = () => {
  cron.schedule("*/1 * * * * *", async () => {
    try {
      await sendOverdueNotifications();
    } catch (error) {
      console.error("Some error occured while notifying users.", error);
    }
  });
};
