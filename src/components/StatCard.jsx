const StatCard = ({ title, value, icon, color = "blue" }) => {
  const colorClasses = {
    blue: "bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200",
    green: "bg-gradient-to-br from-emerald-50 to-emerald-100 border-emerald-200",
    slate: "bg-gradient-to-br from-slate-50 to-slate-100 border-slate-200",
    indigo: "bg-gradient-to-br from-indigo-50 to-indigo-100 border-indigo-200",
  };

  const textColorClasses = {
    blue: "text-blue-700",
    green: "text-emerald-700",
    slate: "text-slate-700",
    indigo: "text-indigo-700",
  };

  const iconBgClasses = {
    blue: "bg-blue-200/50",
    green: "bg-emerald-200/50",
    slate: "bg-slate-200/50",
    indigo: "bg-indigo-200/50",
  };

  return (
    <div className={`${colorClasses[color]} border rounded-xl p-4 sm:p-6 shadow-md hover:shadow-lg transition-all duration-200 hover:-translate-y-1`}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <p className="text-xs sm:text-sm text-gray-600 font-semibold uppercase tracking-wide">{title}</p>
          <p className={`text-lg sm:text-3xl font-bold mt-2 break-words ${textColorClasses[color]}`}>
            {value}
          </p>
        </div>
        <div className={`${iconBgClasses[color]} p-3 rounded-lg flex-shrink-0 text-2xl sm:text-3xl`}>
          {icon}
        </div>
      </div>
    </div>
  );
};

export default StatCard;
