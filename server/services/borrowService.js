export const finalizeBorrow = async ({ user, book, dueDate }) => {
  book.quantity -= 1;
  book.availability = book.quantity > 0;
  await book.save();

  user.borrowedBooks.push({
    bookId: book._id,
    bookTitle: book.title,
    borrowedDate: new Date(),
    dueDate,
  });

  await user.save();
};
