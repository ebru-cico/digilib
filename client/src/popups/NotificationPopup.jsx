import closeIcon from "../assets/close-square.png";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toggleNotificationPopup } from "../store/slices/popUpSlice";
import { sendOverdueNotificationForBorrow } from "../store/slices/borrowSlice";

const NotificationPopup = ({ notifications }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleGoToBorrowRequests = () => {
    dispatch(toggleNotificationPopup());
    navigate("/borrow-requests");
  };

  const handleNotifyUser = async (borrowId) => {
    await dispatch(sendOverdueNotificationForBorrow(borrowId));
    dispatch(toggleNotificationPopup());
  };

  return (
    <div className="fixed inset-0 bg-black/50 p-5 flex items-center justify-center z-50">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-xl">
        <div className="p-6">
          <header className="flex justify-between items-center mb-5 pb-4 border-b border-slate-200">
            <div>
              <h3 className="text-xl font-bold text-slate-900">Notifications</h3>
              <p className="text-sm text-slate-500">Recent user and overdue alerts</p>
            </div>
            <img
              src={closeIcon}
              alt="close icon"
              className="w-6 h-6 cursor-pointer"
              onClick={() => dispatch(toggleNotificationPopup())}
            />
          </header>

          {notifications.length ? (
            <ul className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
              {notifications.map((item) => (
                <li
                  key={item.id}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-4"
                >
                  <div className="flex items-center justify-between gap-4">
                    <h4 className="text-sm font-semibold text-slate-900">{item.title}</h4>
                    {item.date ? (
                      <span className="text-[11px] text-slate-500">{item.date}</span>
                    ) : null}
                  </div>
                  <p className="mt-2 text-sm text-slate-600">{item.description}</p>
                  {item.type === "borrow-request" && (
                    <button
                      type="button"
                      className="mt-4 rounded-full bg-black px-4 py-2 text-xs font-semibold text-white hover:bg-slate-900"
                      onClick={handleGoToBorrowRequests}
                    >
                      View Borrow Management
                    </button>
                  )}
                  {item.type === "overdue" && item.userEmail && (
                    <button
                      type="button"
                      className="mt-4 rounded-full bg-black px-4 py-2 text-xs font-semibold text-white hover:bg-slate-900"
                      onClick={() => handleNotifyUser(item.borrowId)}
                    >
                      Email User
                    </button>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-sm text-slate-500">
              No notifications at the moment.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NotificationPopup;
