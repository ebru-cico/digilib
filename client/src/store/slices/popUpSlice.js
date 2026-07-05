import { createSlice } from "@reduxjs/toolkit";

const popUpSlice = createSlice({
  name: "popup",
  initialState: {
    settingPopup: false,
    addBookPopup: false,
    editBookPopup: false,
    bookDetailsPopup: false,
    readBookPopup: false,
    recordBookPopup: false,
    returnBookPopup: false,
    addNewAdminPopup: false,
    notificationPopup: false,
    deleteBookPopup: false,
    bookIdToDelete: null,
    selectedBook: null,
  },
  reducers: {
    toggleSettingPopup(state) {
      state.settingPopup = !state.settingPopup;
    },
    toggleNotificationPopup(state) {
      state.notificationPopup = !state.notificationPopup;
    },
    showNotificationPopup(state) {
      state.notificationPopup = true;
    },
    hideNotificationPopup(state) {
      state.notificationPopup = false;
    },
    toggleAddBookPopup(state) {
      state.addBookPopup = !state.addBookPopup;
    },
    toggleEditBookPopup(state, action) {
      state.editBookPopup = !state.editBookPopup;
      state.selectedBook = action?.payload || null;
    },
    toggleBookDetailsPopup(state, action) {
      state.bookDetailsPopup = !state.bookDetailsPopup;
      state.selectedBook = action?.payload || null;
    },
    toggleReadBookPopup(state) {
      state.readBookPopup = !state.readBookPopup;
    },
    toggleRecordBookPopup(state) {
      state.recordBookPopup = !state.recordBookPopup;
    },
    toggleReturnBookPopup(state) {
      state.returnBookPopup = !state.returnBookPopup;
    },
    toggleAddNewAdminPopup(state) {
      state.addNewAdminPopup = !state.addNewAdminPopup;
    },
    toggleDeleteBookPopup(state, action) {
      state.deleteBookPopup = !state.deleteBookPopup;
      state.bookIdToDelete = action?.payload || null;
    },
    closeAllPopups(state) {
      state.settingPopup = false;
      state.addBookPopup = false;
      state.editBookPopup = false;
      state.bookDetailsPopup = false;
      state.readBookPopup = false;
      state.recordBookPopup = false;
      state.returnBookPopup = false;
      state.addNewAdminPopup = false;
      state.notificationPopup = false;
    },
  },
});

export const {
  toggleSettingPopup,
  toggleAddBookPopup,
  toggleEditBookPopup,
  toggleBookDetailsPopup,
  toggleReadBookPopup,
  toggleRecordBookPopup,
  toggleReturnBookPopup,
  toggleAddNewAdminPopup,
  toggleNotificationPopup,
  showNotificationPopup,
  hideNotificationPopup,
  toggleDeleteBookPopup,
  closeAllPopups,
} = popUpSlice.actions;

export default popUpSlice.reducer;
