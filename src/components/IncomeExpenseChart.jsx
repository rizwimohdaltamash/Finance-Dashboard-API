import { FaDollarSign } from "react-icons/fa";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const IncomeExpenseChart = ({ income, expense }) => {
  const data = [
    {
      name: "Total",
      income: income || 0,
      expense: expense || 0,
      net: (income || 0) - (expense || 0),
    },
  ];

  const legendPayload = [
    { value: "Income", type: "square", id: "income", color: "#10b981" },
    { value: "Expense", type: "square", id: "expense", color: "#64748b" },
  ];

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2"><FaDollarSign className="text-green-600" /> Income vs Expense</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart
          data={data}
          margin={{ top: 10, right: 24, left: 8, bottom: 10 }}
          barCategoryGap="70%"
          barGap={8}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="name" stroke="#6b7280" />
          <YAxis stroke="#6b7280" />
          <Tooltip
            formatter={(value) => `₹${value.toLocaleString("en-IN")}`}
            contentStyle={{
              backgroundColor: "#f3f4f6",
              border: "1px solid #e5e7eb",
              borderRadius: "0.5rem",
            }}
          />
          <Legend payload={legendPayload} />
          <Bar dataKey="expense" fill="#64748b" name="Expense" maxBarSize={48} radius={[6, 6, 0, 0]} />
          <Bar dataKey="income" fill="#10b981" name="Income" maxBarSize={48} radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
        <div className="bg-emerald-50 rounded-lg p-4 text-center border border-emerald-200">
          <p className="text-sm text-emerald-600 font-semibold">Total Income</p>
          <p className="text-2xl font-bold text-emerald-700 mt-2">
            ₹{(income || 0).toLocaleString("en-IN")}
          </p>
        </div>
        <div className="bg-slate-50 rounded-lg p-4 text-center border border-slate-200">
          <p className="text-sm text-slate-600 font-semibold">Total Expense</p>
          <p className="text-2xl font-bold text-slate-700 mt-2">
            ₹{(expense || 0).toLocaleString("en-IN")}
          </p>
        </div>
        <div
          className={`rounded-lg p-4 text-center border ${
            (income || 0) - (expense || 0) >= 0
              ? "bg-blue-50 border-blue-200"
              : "bg-red-50 border-red-200"
          }`}
        >
          <p
            className={`text-sm font-semibold ${
              (income || 0) - (expense || 0) >= 0
                ? "text-blue-600"
                : "text-red-600"
            }`}
          >
            Net Amount
          </p>
          <p
            className={`text-2xl font-bold mt-2 ${
              (income || 0) - (expense || 0) >= 0
                ? "text-blue-700"
                : "text-red-700"
            }`}
          >
            ₹{((income || 0) - (expense || 0)).toLocaleString("en-IN")}
          </p>
        </div>
      </div>
    </div>
  );
};

export default IncomeExpenseChart;
