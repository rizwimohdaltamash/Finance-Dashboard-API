import { FaPencil, FaTrash } from "react-icons/fa6";

const TransactionCard = ({ transaction, onEdit, onDelete }) => {
  const isIncome = transaction.type === "income";

  return (
    <div className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition-all border-l-4 border-blue-500">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-semibold text-base sm:text-lg capitalize text-slate-900 truncate">
            {transaction.category}
          </h3>
          {transaction.note && <p className="text-gray-600 text-sm line-clamp-2">{transaction.note}</p>}
          <p className="text-gray-500 text-xs mt-2">
            {new Date(transaction.date).toLocaleDateString()}
          </p>
        </div>

        <div
          className={`text-xl sm:text-2xl font-bold flex-shrink-0 ${
            isIncome ? "text-green-500" : "text-red-500"
          }`}
        >
          {isIncome ? "+" : "-"}₹{transaction.amount.toFixed(2)}
        </div>
      </div>

      <div className="flex justify-between items-center mt-3">
        <span className="inline-block bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full capitalize">
          {transaction.type}
        </span>
        {(onEdit || onDelete) && (
          <div className="flex items-center gap-2">
            {onEdit && (
              <button
                type="button"
                onClick={() => onEdit(transaction)}
                className="inline-flex items-center gap-1 bg-blue-600 hover:bg-blue-700 text-white text-xs px-2.5 py-1 rounded-md transition"
              >
                <FaPencil /> Edit
              </button>
            )}
            {onDelete && (
              <button
                type="button"
                onClick={() => onDelete(transaction._id)}
                className="inline-flex items-center gap-1 bg-slate-600 hover:bg-slate-700 text-white text-xs px-2.5 py-1 rounded-md transition"
              >
                <FaTrash /> Delete
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default TransactionCard;
