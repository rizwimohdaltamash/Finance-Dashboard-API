import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import {
  FaChartLine,
  FaDollarSign,
  FaMoneyBill,
  FaList,
  FaPencil,
} from "react-icons/fa6";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";
import LoadingSpinner from "../components/LoadingSpinner";
import CategoryChart from "../components/CategoryChart";
import MonthlyTrendsChart from "../components/MonthlyTrendsChart";
import IncomeExpenseChart from "../components/IncomeExpenseChart";
import { useAuth } from "../hooks/useAuth";
import { useToast } from "../hooks/useToast";
import axiosInstance from "../api/axiosInstance";

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [categoryData, setCategoryData] = useState([]);
  const [monthlyData, setMonthlyData] = useState([]);
  const [recentTransactions, setRecentTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const location = useLocation();
  const toast = useToast();

  const params = new URLSearchParams(location.search);
  const asUserId = params.get("asUserId");
  const asUserName = params.get("asUserName");
  const asUserRole = params.get("asUserRole");
  const isAdminViewingUser = user?.role === "ADMIN" && !!asUserId;

  useEffect(() => {
    fetchDashboardData();
  }, [location.search, user?.role]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const reqParams = isAdminViewingUser ? { params: { userId: asUserId } } : undefined;

      const [summaryRes, categoryRes, monthlyRes, recentRes] = await Promise.all([
        axiosInstance.get("/dashboard/summary", reqParams),
        axiosInstance.get("/dashboard/category-breakdown", reqParams),
        axiosInstance.get("/dashboard/monthly-trends", reqParams),
        axiosInstance.get("/dashboard/recent-transactions", {
          ...(reqParams || {}),
          params: {
            ...(reqParams?.params || {}),
            limit: 5,
          },
        }),
      ]);

      setStats(summaryRes.data.summary);
      setCategoryData(categoryRes.data.categoryBreakdown);
      setMonthlyData(monthlyRes.data.monthlyTrends);
      setRecentTransactions(recentRes.data.recentTransactions);
    } catch (err) {
      if (err.response?.status !== 403) {
        toast.error(err.response?.data?.message || "Failed to fetch dashboard data");
      }
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="flex">
          <Sidebar />
          <div className="flex-1 flex items-center justify-center min-h-screen">
            <LoadingSpinner size="lg" />
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 bg-white p-4 sm:p-6 md:p-8">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 sm:mb-8 text-slate-900 flex items-center gap-3">
            <FaChartLine className="text-blue-600" />
            Dashboard
          </h1>

          {isAdminViewingUser && (
            <div className="mb-6 rounded-lg border border-indigo-200 bg-indigo-50 px-4 py-3 text-indigo-800">
              Viewing dashboard as <span className="font-semibold">{decodeURIComponent(asUserName || "User")}</span> ({asUserRole || "USER"})
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-12">
            <StatCard
              title="Total Income"
              value={`₹${stats?.totalIncome?.toLocaleString("en-IN")}`}
              icon={<FaDollarSign className="text-2xl sm:text-3xl text-green-600" />}
              color="green"
            />
            <StatCard
              title="Total Expense"
              value={`₹${stats?.totalExpense?.toLocaleString("en-IN")}`}
              icon={<FaMoneyBill className="text-2xl sm:text-3xl text-slate-600" />}
              color="slate"
            />
            <StatCard
              title="Net Balance"
              value={`₹${stats?.netBalance?.toLocaleString("en-IN")}`}
              icon={<FaChartLine className={`text-2xl sm:text-3xl ${stats?.netBalance >= 0 ? "text-blue-600" : "text-slate-600"}`} />}
              color={stats?.netBalance >= 0 ? "blue" : "slate"}
            />
            <StatCard
              title="Transactions"
              value={stats?.totalTransactions}
              icon={<FaList className="text-2xl sm:text-3xl text-indigo-600" />}
              color="indigo"
            />
          </div>

          <div className="mb-12">
            <IncomeExpenseChart
              income={stats?.totalIncome || 0}
              expense={stats?.totalExpense || 0}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <CategoryChart data={categoryData} />
            <MonthlyTrendsChart data={monthlyData} />
          </div>

          <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-6 mt-8">
            <h2 className="text-2xl font-bold mb-6 text-slate-900 flex items-center gap-3">
              <FaPencil className="text-blue-600" />
              Recent Transactions
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                  <thead className="bg-gradient-to-r from-slate-50 to-blue-50">
                  <tr>
                    <th className="px-3 sm:px-6 py-3 text-left text-slate-700 font-semibold uppercase tracking-wide text-xs sm:text-sm">Category</th>
                    <th className="px-3 sm:px-6 py-3 text-left text-slate-700 font-semibold uppercase tracking-wide text-xs sm:text-sm">Type</th>
                    <th className="px-3 sm:px-6 py-3 text-left text-slate-700 font-semibold uppercase tracking-wide text-xs sm:text-sm">Amount</th>
                    <th className="hidden sm:table-cell px-3 sm:px-6 py-3 text-left text-slate-700 font-semibold uppercase tracking-wide text-xs sm:text-sm">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {recentTransactions.length === 0 ? (
                    <tr>
                      <td colSpan="4" className="px-6 py-8 text-center text-gray-600">No transactions yet</td>
                    </tr>
                  ) : (
                    recentTransactions.map((trans) => (
                      <tr key={trans._id} className="border-t hover:bg-gray-50">
                        <td className="px-3 sm:px-6 py-3 sm:py-4 capitalize font-semibold text-sm sm:text-base truncate max-w-[100px] sm:max-w-none">{trans.category}</td>
                        <td className="px-3 sm:px-6 py-3 sm:py-4">
                          <span
                            className={`px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-semibold ${
                              trans.type === "income" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                            }`}
                          >
                            {trans.type}
                          </span>
                        </td>
                        <td
                          className={`px-3 sm:px-6 py-3 sm:py-4 font-bold text-sm sm:text-lg ${
                            trans.type === "income" ? "text-green-600" : "text-red-600"
                          }`}
                        >
                          {trans.type === "income" ? "+" : "-"}₹{trans.amount.toLocaleString("en-IN")}
                        </td>
                        <td className="hidden sm:table-cell px-3 sm:px-6 py-3 sm:py-4 text-gray-600 text-sm">{new Date(trans.date).toLocaleDateString("en-IN")}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default Dashboard;
