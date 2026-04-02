import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { FaCreditCard, FaPencil, FaFloppyDisk, FaXmark, FaPlus } from "react-icons/fa6";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import TransactionCard from "../components/TransactionCard";
import LoadingSpinner from "../components/LoadingSpinner";
import Pagination from "../components/Pagination";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";
import { useAuth } from "../hooks/useAuth";
import { useToast } from "../hooks/useToast";
import axiosInstance from "../api/axiosInstance";

const Transactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingTransactionId, setEditingTransactionId] = useState(null);
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({ type: "", category: "" });
  const [formData, setFormData] = useState({
    amount: "",
    type: "expense",
    category: "",
    date: new Date().toISOString().split("T")[0],
    note: "",
  });
  const { user } = useAuth();
  const location = useLocation();
  const toast = useToast();

  const paramsFromQuery = new URLSearchParams(location.search);
  const asUserId = paramsFromQuery.get("asUserId");
  const asUserName = paramsFromQuery.get("asUserName");
  const asUserRole = paramsFromQuery.get("asUserRole");
  const isAdminViewingUser = user?.role === "ADMIN" && !!asUserId;

  const LIMIT = 10;

  useEffect(() => {
    fetchTransactions();
  }, [page, searchTerm, filters, location.search, user?.role]);

  const fetchTransactions = async () => {
    try {
      setLoading(true);
      const params = {
        skip: (page - 1) * LIMIT,
      };

      if (filters.type) params.type = filters.type;
      if (filters.category) params.category = filters.category;
      if (searchTerm) params.search = searchTerm;
      if (isAdminViewingUser) params.createdBy = asUserId;

      const endpoint = isAdminViewingUser
        ? "/transactions/all"
        : "/transactions/user/my-transactions";

      const response = await axiosInstance.get(endpoint, { params });
      setTransactions(response.data.transactions);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to fetch transactions");
    } finally {
      setLoading(false);
    }
  };

  const resetFormState = () => {
    setShowForm(false);
    setEditingTransactionId(null);
    setFormData({
      amount: "",
      type: "expense",
      category: "",
      date: new Date().toISOString().split("T")[0],
      note: "",
    });
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingTransactionId) {
        await axiosInstance.patch(`/transactions/${editingTransactionId}`, formData);
        toast.success("Transaction updated successfully!");
      } else {
        await axiosInstance.post("/transactions", formData);
        toast.success("Transaction created successfully!");
      }

      resetFormState();
      setPage(1);
      fetchTransactions();
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          (editingTransactionId
            ? "Failed to update transaction"
            : "Failed to create transaction")
      );
    }
  };

  const handleEditTransaction = (transaction) => {
    setFormData({
      amount: transaction.amount,
      type: transaction.type,
      category: transaction.category,
      date: transaction.date
        ? new Date(transaction.date).toISOString().split("T")[0]
        : new Date().toISOString().split("T")[0],
      note: transaction.note || "",
    });
    setEditingTransactionId(transaction._id);
    setShowForm(true);
  };

  const handleDeleteTransaction = async (transactionId) => {
    try {
      await axiosInstance.delete(`/transactions/${transactionId}`);
      toast.success("Transaction deleted successfully!");
      fetchTransactions();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete transaction");
    }
  };

  const handleSearch = (searchValue) => {
    setSearchTerm(searchValue);
    setPage(1);
  };

  const handleFilter = (newFilters, isReset = false) => {
    setFilters(newFilters);
    if (isReset) {
      setSearchTerm("");
    }
    setPage(1);
  };

  return (
    <>
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 bg-white p-4 sm:p-6 md:p-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 sm:mb-8 gap-4 sm:gap-0">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 flex items-center gap-3">
              <FaCreditCard className="text-blue-600" /> Transactions
            </h1>
            {!isAdminViewingUser && (
              <button
                onClick={() => {
                  if (showForm) {
                    resetFormState();
                  } else {
                    setShowForm(true);
                  }
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-lg transition flex items-center gap-2"
              >
                {showForm ? <><FaXmark /> Cancel</> : <><FaPlus /> Add Transaction</>}
              </button>
            )}
          </div>

          {isAdminViewingUser && (
            <div className="mb-6 rounded-lg border border-indigo-200 bg-indigo-50 px-4 py-3 text-indigo-800">
              Viewing transactions as <span className="font-semibold">{decodeURIComponent(asUserName || "User")}</span> ({asUserRole || "USER"})
            </div>
          )}

          {!isAdminViewingUser && showForm && (
            <div className="bg-white rounded-lg shadow p-6 mb-8">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <FaPencil className="text-blue-600" /> {editingTransactionId ? "Edit Transaction" : "Add New Transaction"}
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Amount *</label>
                    <input
                      type="number"
                      name="amount"
                      value={formData.amount}
                      onChange={handleFormChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                      placeholder="Enter amount"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Type *</label>
                    <select
                      name="type"
                      value={formData.type}
                      onChange={handleFormChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                    >
                      <option value="expense">Expense</option>
                      <option value="income">Income</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Category *</label>
                    <input
                      type="text"
                      name="category"
                      value={formData.category}
                      onChange={handleFormChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                      placeholder="e.g., Food, Rent, Salary"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Date *</label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleFormChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Note (Optional)</label>
                  <textarea
                    name="note"
                    value={formData.note}
                    onChange={handleFormChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                    placeholder="Add a note"
                    rows="3"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2 rounded-md transition items-center justify-center gap-2"
                >
                  <FaFloppyDisk /> {editingTransactionId ? "Save Changes" : "Add Transaction"}
                </button>
              </form>
            </div>
          )}

          <div className="mb-6">
            <SearchBar
              onSearch={handleSearch}
              placeholder="Search by category or note..."
              value={searchTerm}
            />
          </div>

          <FilterBar onFilter={handleFilter} />

          <div className="space-y-4 mb-8">
            {loading ? (
              <div className="flex justify-center py-8">
                <LoadingSpinner size="md" />
              </div>
            ) : transactions.length === 0 ? (
              <div className="bg-white rounded-lg shadow p-8 text-center text-gray-600">
                <p className="text-lg">No transactions found</p>
                <p className="text-sm mt-2">Try adjusting your filters or add a new transaction</p>
              </div>
            ) : (
              transactions.map((transaction) => (
                <TransactionCard
                  key={transaction._id}
                  transaction={transaction}
                  onEdit={isAdminViewingUser ? undefined : handleEditTransaction}
                  onDelete={isAdminViewingUser ? undefined : handleDeleteTransaction}
                />
              ))
            )}
          </div>

          {transactions.length > 0 && (
            <Pagination
              page={page}
              limit={LIMIT}
              total={transactions.length >= LIMIT ? (page + 1) * LIMIT : page * LIMIT}
              onPageChange={setPage}
            />
          )}
        </main>
      </div>
    </>
  );
};

export default Transactions;
