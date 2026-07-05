import { RiNotificationLine } from "react-icons/ri";

const NotificationsPanel = ({ title, notifications, actionLabel, onAction }) => {
  return (
    <div className="rounded-xl border border-gray-700 bg-slate-900 p-4 shadow-sm">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-white">
          <RiNotificationLine className="h-5 w-5 text-cyan-400" />
          <h2 className="text-lg font-semibold">{title}</h2>
        </div>
        {onAction && actionLabel ? (
          <button
            type="button"
            onClick={onAction}
            className="rounded-lg bg-cyan-500 px-3 py-1.5 text-sm font-medium text-slate-950 transition hover:bg-cyan-400"
          >
            {actionLabel}
          </button>
        ) : null}
      </div>

      {notifications?.length ? (
        <ul className="space-y-3">
          {notifications.map((item) => (
            <li
              key={item.id}
              className="rounded-xl border border-slate-700 bg-slate-950 p-3 text-sm text-slate-200"
            >
              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between gap-2 text-sm text-slate-300">
                  <span className="font-semibold text-slate-100">{item.title}</span>
                  {item.date ? (
                    <span className="text-xs text-slate-500">{item.date}</span>
                  ) : null}
                </div>
                <p className="text-slate-300">{item.description}</p>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="rounded-xl border border-slate-700 bg-slate-950 p-4 text-sm text-slate-400">
          No notifications right now.
        </div>
      )}
    </div>
  );
};

export default NotificationsPanel;
