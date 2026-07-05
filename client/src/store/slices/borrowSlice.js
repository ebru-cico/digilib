import { createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { toggleRecordBookPopup } from "./popUpSlice";

const borrowSlice = createSlice({
  name: "borrow",
  initialState: {
    loading: false,
    error: null,
    userBorrowedBooks: [],
    allBorrowedBooks: [],
    borrowRequests: [],
    message: null,
  },
  reducers: {
    fetchUserBorrowedBooksRequest(state) {
      state.loading = true;
      state.error = null;
      state.message = null;
    },
    fetchUserBorrowedBooksSuccess(state, action) {
      state.loading = false;
      state.userBorrowedBooks = action.payload;
    },
    fetchUserBorrowedBooksFailed(state, action) {
      state.loading = false;
      state.error = action.payload;
    },
    recordBookRequests(state) {
      state.loading = true;
      state.error = null;
      state.message = null;
    },
    recordBookRequestsSuccess(state, action) {
      state.loading = false;
      state.message = action.payload;
    },
    recordBookRequestsFailed(state, action) {
      state.loading = false;
      state.error = action.payload;
      state.message = null;
    },
    fetchAllBorrowedBooksRequest(state) {
      state.loading = true;
      state.error = null;
      state.message = null;
    },
    fetchAllBorrowedBooksSuccess(state, action) {
      state.loading = false;
      state.allBorrowedBooks = action.payload;
    },
    fetchAllBorrowedBooksFailed(state, action) {
      state.loading = false;
      state.error = action.payload;
    },
    returnBookRequest(state) {
      state.loading = true;
      state.error = null;
      state.message = null;
    },
    returnBookSuccess(state, action) {
      state.loading = false;
      state.message = action.payload;
    },
    returnBookFailed(state, action) {
      state.loading = false;
      state.error = action.payload;
      state.message = null;
    },
    fetchBorrowRequestsRequest(state) {
      state.loading = true;
      state.error = null;
    },

    fetchBorrowRequestsSuccess(state, action) {
      state.loading = false;
      state.borrowRequests = action.payload;
    },

    fetchBorrowRequestsFailed(state, action) {
      state.loading = false;
      state.error = action.payload;
    },
    approveBorrowRequestRequest(state) {
      state.loading = true;
      state.error = null;
      state.message = null;
    },
    approveBorrowRequestSuccess(state, action) {
      state.loading = false;
      state.message = action.payload;
    },
    approveBorrowRequestFailed(state, action) {
      state.loading = false;
      state.error = action.payload;
    },
    rejectBorrowRequestRequest(state) {
      state.loading = true;
      state.error = null;
      state.message = null;
    },
    rejectBorrowRequestSuccess(state, action) {
      state.loading = false;
      state.message = action.payload;
    },
    rejectBorrowRequestFailed(state, action) {
      state.loading = false;
      state.error = action.payload;
    },
    sendOverdueNotificationsRequest(state) {
      state.loading = true;
      state.error = null;
      state.message = null;
    },
    sendOverdueNotificationsSuccess(state, action) {
      state.loading = false;
      state.message = action.payload;
    },
    sendOverdueNotificationsFailed(state, action) {
      state.loading = false;
      state.error = action.payload;
      state.message = null;
    },
    sendOverdueNotificationForBorrowRequest(state) {
      state.loading = true;
      state.error = null;
      state.message = null;
    },
    sendOverdueNotificationForBorrowSuccess(state, action) {
      state.loading = false;
      state.message = action.payload;
    },
    sendOverdueNotificationForBorrowFailed(state, action) {
      state.loading = false;
      state.error = action.payload;
      state.message = null;
    },
    resetBorrowSlice(state) {
      state.loading = false;
      state.error = null;
      state.message = null;
    },
  },
});

export const fetchUserBorrowedBooks = () => async (dispatch) => {
  dispatch(borrowSlice.actions.fetchUserBorrowedBooksRequest());
  await axios
    .get("http://localhost:4000/api/v1/borrow/my-borrowed-books", {
      withCredentials: true,
    })
    .then((res) => {
      dispatch(
        borrowSlice.actions.fetchUserBorrowedBooksSuccess(
          res.data.borrowedBooks,
        ),
      );
    })
    .catch((err) => {
      dispatch(
        borrowSlice.actions.fetchUserBorrowedBooksFailed(
          err.response.data.message,
        ),
      );
    });
};

export const fetchAllBorrowedBooks = () => async (dispatch) => {
  dispatch(borrowSlice.actions.fetchAllBorrowedBooksRequest());
  await axios
    .get("http://localhost:4000/api/v1/borrow/borrowed-books-by-users", {
      withCredentials: true,
    })
    .then((res) => {
      dispatch(
        borrowSlice.actions.fetchAllBorrowedBooksSuccess(
          res.data.borrowedBooks,
        ),
      );
    })
    .catch((err) => {
      dispatch(
        borrowSlice.actions.fetchAllBorrowedBooksFailed(
          err.response.data.message,
        ),
      );
    });
};

export const recordBorrowBook =
  ({ bookId, email }) =>
  async (dispatch) => {
    dispatch(borrowSlice.actions.recordBookRequests());
    await axios
      .post(
        `http://localhost:4000/api/v1/borrow/record-borrow-book/${bookId}`,
        { email },
        {
          withCredentials: true,
          headers: {
            "Content-Type": "application/json",
          },
        },
      )
      .then((res) => {
        dispatch(
          borrowSlice.actions.recordBookRequestsSuccess(res.data.message),
        );
        dispatch(toggleRecordBookPopup());
        dispatch(fetchBorrowRequests());
      })
      .catch((err) => {
        dispatch(
          borrowSlice.actions.recordBookRequestsFailed(
            err.response.data.message,
          ),
        );
      });
  };

export const returnBook = (email, id) => async (dispatch) => {
  dispatch(borrowSlice.actions.returnBookRequest());
  await axios
    .put(
      `http://localhost:4000/api/v1/borrow/return-borrowed-book/${id}`,
      { email },
      {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      },
    )
    .then((res) => {
      dispatch(borrowSlice.actions.returnBookSuccess(res.data.message));
    })
    .catch((err) => {
      dispatch(borrowSlice.actions.returnBookFailed(err.response.data.message));
    });
};

export const fetchBorrowRequests = () => async (dispatch) => {
  dispatch(borrowSlice.actions.fetchBorrowRequestsRequest());

  await axios
    .get("http://localhost:4000/api/v1/borrow/my-borrow-requests", {
      withCredentials: true,
    })
    .then((res) => {
      dispatch(
        borrowSlice.actions.fetchBorrowRequestsSuccess(res.data.borrowRequests),
      );
    })
    .catch((err) => {
      dispatch(
        borrowSlice.actions.fetchBorrowRequestsFailed(
          err.response.data.message,
        ),
      );
    });
};

export const approveBorrowRequest = (borrowId) => async (dispatch) => {
  dispatch(borrowSlice.actions.approveBorrowRequestRequest());

  await axios
    .put(
      `http://localhost:4000/api/v1/borrow/approve-request/${borrowId}`,
      {},
      { withCredentials: true },
    )
    .then((res) => {
      dispatch(
        borrowSlice.actions.approveBorrowRequestSuccess(res.data.message),
      );
      dispatch(fetchPendingBorrowRequests());
    })
    .catch((err) => {
      dispatch(
        borrowSlice.actions.approveBorrowRequestFailed(
          err.response?.data?.message || "Failed to approve request",
        ),
      );
    });
};

export const rejectBorrowRequest = (borrowId) => async (dispatch) => {
  dispatch(borrowSlice.actions.rejectBorrowRequestRequest());

  await axios
    .put(
      `http://localhost:4000/api/v1/borrow/reject-request/${borrowId}`,
      {},
      { withCredentials: true },
    )
    .then((res) => {
      dispatch(
        borrowSlice.actions.rejectBorrowRequestSuccess(res.data.message),
      );
      dispatch(fetchPendingBorrowRequests());
    })
    .catch((err) => {
      dispatch(
        borrowSlice.actions.rejectBorrowRequestFailed(
          err.response?.data?.message || "Failed to reject request",
        ),
      );
    });
};

export const fetchPendingBorrowRequests = () => async (dispatch) => {
  dispatch(borrowSlice.actions.fetchBorrowRequestsRequest());

  await axios
    .get("http://localhost:4000/api/v1/borrow/pending-requests", {
      withCredentials: true,
    })
    .then((res) => {
      dispatch(
        borrowSlice.actions.fetchBorrowRequestsSuccess(res.data.borrowRequests),
      );
    })
    .catch((err) => {
      dispatch(
        borrowSlice.actions.fetchBorrowRequestsFailed(
          err.response?.data?.message || "Failed to fetch pending requests",
        ),
      );
    });
};

export const sendOverdueNotifications = () => async (dispatch) => {
  dispatch(borrowSlice.actions.sendOverdueNotificationsRequest());

  await axios
    .post(
      "http://localhost:4000/api/v1/borrow/notify-overdue-users",
      {},
      {
        withCredentials: true,
      },
    )
    .then((res) => {
      dispatch(
        borrowSlice.actions.sendOverdueNotificationsSuccess(res.data.message),
      );
    })
    .catch((err) => {
      dispatch(
        borrowSlice.actions.sendOverdueNotificationsFailed(
          err.response?.data?.message || "Failed to send notification",
        ),
      );
    });
};

export const sendOverdueNotificationForBorrow = (borrowId) => async (dispatch) => {
  dispatch(borrowSlice.actions.sendOverdueNotificationForBorrowRequest());

  await axios
    .post(
      `http://localhost:4000/api/v1/borrow/notify-overdue-user/${borrowId}`,
      {},
      {
        withCredentials: true,
      },
    )
    .then((res) => {
      dispatch(
        borrowSlice.actions.sendOverdueNotificationForBorrowSuccess(res.data.message),
      );
    })
    .catch((err) => {
      dispatch(
        borrowSlice.actions.sendOverdueNotificationForBorrowFailed(
          err.response?.data?.message || "Failed to send notification",
        ),
      );
    });
};

export const resetBorrowSlice = () => (dispatch) => {
  dispatch(borrowSlice.actions.resetBorrowSlice());
};

export default borrowSlice.reducer;
