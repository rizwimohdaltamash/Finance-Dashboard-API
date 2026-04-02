import { FaChartPie } from "react-icons/fa";
import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer } from "recharts";

const COLORS = ["#3b82f6", "#ef4444", "#10b981", "#f59e0b", "#8b5cf6", "#ec4899"];

const CategoryChart = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-[320px] bg-blue-50 rounded-lg border border-blue-200">
        <p className="text-gray-500">No category data available</p>
      </div>
    );
  }

  // Prepare data for pie chart
  const chartData = data.map((item) => ({
    name: item.category,
    value: item.totalAmount ?? item.total ?? 0,
  }));

  const hasValidValues = chartData.some((item) => item.value > 0);

  if (!hasValidValues) {
    return (
      <div className="flex items-center justify-center min-h-[320px] bg-blue-50 rounded-lg border border-blue-200">
        <p className="text-gray-500">No category totals to display</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
        <FaChartPie className="text-blue-600" /> Category Breakdown
      </h3>
      <ResponsiveContainer width="100%" height={320}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, value }) =>
              `${name}: ₹${value.toLocaleString("en-IN")}`
            }
            outerRadius={95}
            paddingAngle={2}
            fill="#8884d8"
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value) => `₹${value.toLocaleString("en-IN")}`}
            contentStyle={{
              backgroundColor: "#f3f4f6",
              border: "1px solid #e5e7eb",
              borderRadius: "0.5rem",
            }}
          />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CategoryChart;
