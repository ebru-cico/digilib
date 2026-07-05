import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { GiHamburgerMenu } from "react-icons/gi";
import settingIcon from "../assets/setting.png";
import userIcon from "../assets/user.png";
import { RiNotification3Line } from "react-icons/ri";
import { toggleNotificationPopup, toggleSettingPopup } from "../store/slices/popUpSlice";
import NotificationPopup from "../popups/NotificationPopup";

const Header = ({ isSidebarOpen = false, setIsSidebarOpen = () => {} }) => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { borrowRequests, allBorrowedBooks } = useSelector(
    (state) => state.borrow,
  );
  const { notificationPopup } = useSelector((state) => state.popup);

  const [hasNewNotifications, setHasNewNotifications] = useState(false);
  const prevNotificationCount = useRef(0);
  const [currentTime, setCurrentTime] = useState("");
  const [currentDate, setCurrentDate] = useState("");

  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();

      const hours = now.getHours() % 12 || 12;
      const minutes = now.getMinutes().toString().padStart(2, "0");
      const ampm = now.getHours() >= 12 ? "PM" : "AM";
      setCurrentTime(`${hours}:${minutes}:${ampm}`);

      const options = { month: "short", day: "numeric", year: "numeric" };
      setCurrentDate(now.toLocaleDateString("en-US", options));
    };

    updateDateTime();

    const intervalId = setInterval(updateDateTime, 1000);

    return () => clearInterval(intervalId);
  }, []);

  const notificationItems = () => {
    if (user?.role === "Admin") {
      const pending = (borrowRequests || []).map((request) => ({
        id: request._id,
        type: "borrow-request",
        borrowId: request._id,
        title: "New borrow request",
        description: `Request for ${request.book?.title || "a book"} from ${request.user?.name || "a user"}.`,
        date: request.createdAt ? new Date(request.createdAt).toLocaleDateString() : undefined,
      }));

      const overdue = (allBorrowedBooks || [])
        .filter(
          (borrow) =>
            borrow.status === "approved" &&
            !borrow.returnDate &&
            new Date(borrow.dueDate) < new Date(),
        )
        .map((borrow) => ({
          id: borrow._id,
          type: "overdue",
          borrowId: borrow._id,
          userEmail: borrow.user?.email,
          title: "Overdue borrow",
          description: `The book ${borrow.book?.title || "Unknown"} borrowed by ${borrow.user?.name || "a user"} is overdue.`,
          date: borrow.dueDate ? new Date(borrow.dueDate).toLocaleDateString() : undefined,
        }));

      return [...pending, ...overdue];
    }

    const approved = (borrowRequests || [])
      .filter((request) => request.status === "approved")
      .map((request) => ({
        id: request._id,
        title: "Request approved",
        description: `Your request for ${request.book?.title || "a book"} has been approved.`,
        date: request.updatedAt ? new Date(request.updatedAt).toLocaleDateString() : undefined,
      }));

    const rejected = (borrowRequests || [])
      .filter((request) => request.status === "rejected")
      .map((request) => ({
        id: request._id,
        title: "Request declined",
        description: `Your request for ${request.book?.title || "a book"} was declined.`,
        date: request.updatedAt ? new Date(request.updatedAt).toLocaleDateString() : undefined,
      }));

    const overdue = (borrowRequests || [])
      .filter(
        (request) =>
          request.status === "approved" &&
          !request.returnDate &&
          new Date(request.dueDate) < new Date(),
      )
      .map((request) => ({
        id: request._id,
        type: "overdue",
        title: "Overdue book",
        description: `The book ${request.book?.title || request.bookTitle || "Unknown"} you borrowed is overdue. Please return it.`,
        date: request.dueDate ? new Date(request.dueDate).toLocaleDateString() : undefined,
      }));

    return [...approved, ...rejected, ...overdue];
  };

  const notifications = notificationItems();

  useEffect(() => {
    if (notificationPopup) {
      setHasNewNotifications(false);
    } else if (notifications.length > prevNotificationCount.current) {
      setHasNewNotifications(true);
    } else if (notifications.length === 0) {
      setHasNewNotifications(false);
    }

    prevNotificationCount.current = notifications.length;
  }, [notificationPopup, notifications.length]);

  return (
    <>
      <header className="absolute top-0 bg-white w-full py-4 px-6 left-0 shadow-md flex justify-between items-center z-20">
        {/* LEFT SIDE */}
        <div className="flex items-center gap-2 md:gap-4">
          <button
            type="button"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="md:hidden z-20 flex justify-center items-center bg-black rounded-md h-9 w-9 text-white"
            aria-label="Toggle sidebar"
          >
            <GiHamburgerMenu className="text-2xl" />
          </button>
          <img src={userIcon} alt="userIcon" className="w-8 h-8" />
          <div className="flex flex-col">
            <span className="text-sm font-medium sm:text-lg lg:text-x1 sm:font-semibold">
              {user && user.name}
            </span>
            <span className="text-sm font-medium sm:text-lg sm:font-medium">
              {user && user.role}
            </span>
          </div>
        </div>
        {/* RIGHT SIDE */}
        <div className="flex items-center gap-3 relative">
          <div className="flex flex-col text-sm lg:text-base items-end font-semibold">
            <span>{currentTime}</span>
            <span>{currentDate}</span>
          </div>
          <span className="bg-black h-14 w-[2px]" />
          <button
            type="button"
            onClick={() => dispatch(toggleNotificationPopup())}
            className="relative inline-flex h-8 w-8 items-center justify-center rounded-full bg-transparent p-0 text-black hover:bg-slate-100"
            aria-label="Toggle notifications"
          >
            <RiNotification3Line className="w-6 h-6" />
            {hasNewNotifications && (
              <span className="absolute top-1 right-1 h-2.5 w-2.5 rounded-full bg-red-500" />
            )}
          </button>
          <img
            src={settingIcon}
            alt="settingIcon"
            className="hidden md:inline-flex w-8 h-8 cursor-pointer"
            onClick={() => dispatch(toggleSettingPopup())}
          />

          {notificationPopup && (
            <NotificationPopup notifications={notifications} />
          )}
        </div>
      </header>
    </>
  );
};

export default Header;
