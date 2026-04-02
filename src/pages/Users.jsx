import { useState, useEffect } from "react";
import { FaUserGroup, FaPencil, FaTrash, FaFloppyDisk } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import LoadingSpinner from "../components/LoadingSpinner";
import Pagination from "../components/Pagination";
import { useToast } from "../hooks/useToast";
import axiosInstance from "../api/axiosInstance";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [editingUser, setEditingUser] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [editModal, setEditModal] = useState({
    role: "",
    status: "",
  });
  const toast = useToast();
  const navigate = useNavigate();

  const LIMIT = 10;

  useEffect(() => {
    fetchUsers();
  }, [page]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get("/users", {
        params: {
          skip: (page - 1) * LIMIT,
        },
      });
      setUsers(response.data.users);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  const handleEditClick = (user) => {
    setEditingUser(user._id);
    setEditModal({
      role: user.role,
      status: user.status,
    });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditModal((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSaveEdit = async () => {
    try {
      await axiosInstance.patch(`/users/${editingUser}`, {
        role: editModal.role,
        status: editModal.status,
      });
      toast.success("User updated successfully!");
      setEditingUser(null);
      fetchUsers();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update user");
    }
  };

  const handleConfirmDelete = async () => {
    try {
      await axiosInstance.delete(`/users/${deleteConfirm}`);
      toast.success("User deleted successfully!");
      setDeleteConfirm(null);
      setPage(1);
      fetchUsers();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete user");
    }
  };

  const handleViewUserDashboard = (user) => {
    navigate(`/dashboard?asUserId=${user._id}&asUserName=${encodeURIComponent(user.name)}&asUserRole=${user.role}`);
  };

  const handleViewUserTransactions = (user) => {
    navigate(`/transactions?asUserId=${user._id}&asUserName=${encodeURIComponent(user.name)}&asUserRole=${user.role}`);
  };

  if (loading && page === 1) {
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
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 sm:mb-8 text-gray-800 flex items-center gap-3"><FaUserGroup className="text-blue-600" /> Users</h1>

          <div className="bg-white rounded-lg shadow overflow-hidden">
            {loading ? (
              <div className="flex justify-center py-8">
                <LoadingSpinner size="md" />
              </div>
            ) : users.length === 0 ? (
              <div className="text-center py-8 text-gray-600">
                <p>No users found</p>
              </div>
            ) : (
              <>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm sm:text-base table-fixed">
                    <thead className="bg-gray-100 border-b border-gray-200">
                      <tr>
                        <th className="px-2 sm:px-6 py-3 text-left text-gray-700 font-semibold">
                          Name
                        </th>
                        <th className="hidden sm:table-cell px-2 sm:px-6 py-3 text-left text-gray-700 font-semibold">
                          Email
                        </th>
                        <th className="px-2 sm:px-6 py-3 text-center text-gray-700 font-semibold">
                          Role
                        </th>
                        <th className="hidden md:table-cell px-2 sm:px-6 py-3 text-center text-gray-700 font-semibold">
                          Status
                        </th>
                        <th className="px-2 sm:px-6 py-3 text-center text-gray-700 font-semibold">
                          View As
                        </th>
                        <th className="px-2 sm:px-6 py-3 text-center text-gray-700 font-semibold">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((user) => (
                        <tr
                          key={user._id}
                          className="border-t border-gray-200 hover:bg-gray-50 transition"
                        >
                          <td className="px-2 sm:px-6 py-3 sm:py-4 font-medium text-gray-800 text-xs sm:text-base">
                            {user.name}
                          </td>
                          <td className="hidden sm:table-cell px-2 sm:px-6 py-3 sm:py-4 text-gray-600 text-xs sm:text-base">
                            {user.email}
                          </td>
                          <td className="px-2 sm:px-6 py-3 sm:py-4 text-center">
                            <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 sm:px-3 py-1 rounded-full font-medium">
                              {user.role}
                            </span>
                          </td>
                          <td className="hidden md:table-cell px-2 sm:px-6 py-3 sm:py-4 text-center">
                            <span
                              className={`inline-block text-xs px-2 sm:px-3 py-1 rounded-full font-medium ${
                                user.status === "ACTIVE"
                                  ? "bg-green-100 text-green-800"
                                  : "bg-red-100 text-red-800"
                              }`}
                            >
                              {user.status}
                            </span>
                          </td>
                          <td className="px-2 sm:px-6 py-3 sm:py-4">
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2">
                              <button
                                type="button"
                                onClick={() => handleViewUserDashboard(user)}
                                className="bg-emerald-600 hover:bg-emerald-700 text-white px-2 sm:px-3 py-1 rounded text-xs sm:text-sm transition w-full sm:w-auto"
                                title="View this user's dashboard"
                              >
                                <span className="hidden sm:inline">Dashboard</span>
                                <span className="sm:hidden">📊</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => handleViewUserTransactions(user)}
                                className="bg-indigo-600 hover:bg-indigo-700 text-white px-2 sm:px-3 py-1 rounded text-xs sm:text-sm transition w-full sm:w-auto"
                                title="View this user's transactions"
                              >
                                <span className="hidden sm:inline">Txns</span>
                                <span className="sm:hidden">💳</span>
                              </button>
                            </div>
                          </td>
                          <td className="px-2 sm:px-6 py-3 sm:py-4">
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2">
                            <button
                              type="button"
                              onClick={() => handleEditClick(user)}
                              className="bg-blue-500 hover:bg-blue-600 text-white px-2 sm:px-3 py-1 rounded text-xs sm:text-sm transition inline-flex items-center justify-center gap-1 w-full sm:w-auto"
                              title="Edit User"
                            >
                              <FaPencil /><span className="hidden sm:inline">Edit</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeleteConfirm(user._id)}
                              className="bg-slate-600 hover:bg-slate-700 text-white px-2 sm:px-3 py-1 rounded text-xs sm:text-sm transition inline-flex items-center justify-center gap-1 w-full sm:w-auto"
                              title="Delete User"
                            >
                              <FaTrash /><span className="hidden sm:inline">Delete</span>
                            </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Pagination */}
                <div className="px-6 py-4 border-t border-gray-200">
                  <Pagination
                    page={page}
                    limit={LIMIT}
                    total={users.length >= LIMIT ? (page + 1) * LIMIT : page * LIMIT}
                    onPageChange={setPage}
                  />
                </div>
              </>
            )}
          </div>
        </main>
      </div>

      {/* Edit Modal */}
      {editingUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-8 max-w-sm w-full mx-4">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2"><FaPencil className="text-blue-600" /> Edit User</h2>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Role
                </label>
                <select
                  name="role"
                  value={editModal.role}
                  onChange={handleEditChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                >
                  <option value="ADMIN">ADMIN</option>
                  <option value="ANALYST">ANALYST</option>
                  <option value="VIEWER">VIEWER</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Status
                </label>
                <select
                  name="status"
                  value={editModal.status}
                  onChange={handleEditChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                >
                  <option value="ACTIVE">ACTIVE</option>
                  <option value="INACTIVE">INACTIVE</option>
                </select>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleSaveEdit}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition flex items-center justify-center gap-2"
              >
                <FaFloppyDisk /> Save
              </button>
              <button
                onClick={() => setEditingUser(null)}
                className="flex-1 bg-gray-500 hover:bg-gray-600 text-white font-semibold py-2 rounded-lg transition"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-8 max-w-sm w-full mx-4">
            <h2 className="text-2xl font-bold mb-4 text-red-600">⚠️ Delete User</h2>
            <p className="text-gray-700 mb-6">
              Are you sure you want to delete this user? This action cannot be undone.
            </p>

            <div className="flex gap-3">
              <button
                onClick={handleConfirmDelete}
                className="flex-1 bg-slate-600 hover:bg-slate-700 text-white font-semibold py-2 rounded-lg transition flex items-center justify-center gap-2"
              >
                <FaTrash /> Delete
              </button>
              <button
                onClick={() => setDeleteConfirm(null)}
                className="flex-1 bg-gray-500 hover:bg-gray-600 text-white font-semibold py-2 rounded-lg transition"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Users;
