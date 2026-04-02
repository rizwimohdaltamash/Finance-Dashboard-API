import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { FiMenu, FiX } from "react-icons/fi";
import { MdDashboard, MdCreditCard, MdAdminPanelSettings } from "react-icons/md";

const Sidebar = () => {
  const { user } = useAuth();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        className="sm:hidden fixed bottom-4 right-4 z-40 bg-gradient-to-r from-blue-600 to-blue-700 text-white p-3 rounded-full shadow-lg hover:shadow-xl transition"
        onClick={() => setIsMobileOpen(!isMobileOpen)}
      >
        {isMobileOpen ? <FiX className="text-xl" /> : <FiMenu className="text-xl" />}
      </button>

      {/* Sidebar - Mobile only drawer */}
      <aside
        className={`fixed sm:hidden w-64 h-screen bg-gradient-to-b from-slate-900 to-slate-800 text-white p-4 transition-transform duration-300 z-30 border-r border-blue-600/10 ${
          isMobileOpen ? "translate-x-0" : "-translate-x-full"
        } top-16 left-0`}
      >
        <div className="space-y-6 h-full flex flex-col">
          <div>
            <h3 className="text-xs sm:text-sm font-bold mb-4 uppercase tracking-widest text-gray-400">Menu</h3>
            <nav className="space-y-2">
              <Link
                to="/dashboard"
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm sm:text-base transition duration-200 ${
                  isActive("/dashboard")
                    ? "bg-blue-600/80 font-semibold text-white shadow-lg"
                    : "text-gray-300 hover:bg-slate-700/50"
                }`}
                onClick={() => setIsMobileOpen(false)}
              >
                <MdDashboard className="text-lg" />
                Dashboard
              </Link>
              <Link
                to="/transactions"
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm sm:text-base transition duration-200 ${
                  isActive("/transactions")
                    ? "bg-blue-600/80 font-semibold text-white shadow-lg"
                    : "text-gray-300 hover:bg-slate-700/50"
                }`}
                onClick={() => setIsMobileOpen(false)}
              >
                <MdCreditCard className="text-lg" />
                Transactions
              </Link>
              {user?.role === "ADMIN" && (
                <Link
                  to="/users"
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm sm:text-base transition duration-200 ${
                    isActive("/users")
                      ? "bg-blue-600/80 font-semibold text-white shadow-lg"
                      : "text-gray-300 hover:bg-slate-700/50"
                  }`}
                  onClick={() => setIsMobileOpen(false)}
                >
                  <MdAdminPanelSettings className="text-lg" />
                  Users
                </Link>
              )}
            </nav>
          </div>

          <div className="mt-auto pt-6 border-t border-blue-600/20">
            <div className="bg-blue-600/10 rounded-lg p-3 border border-blue-600/20">
              <p className="text-xs text-gray-400 font-semibold uppercase tracking-wide mb-1">Current Role</p>
              <p className="text-sm font-bold text-blue-400">{user?.role}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          className="sm:hidden fixed inset-0 bg-black bg-opacity-50 z-20"
          onClick={() => setIsMobileOpen(false)}
        />
      )}
    </>
  );
};

export default Sidebar;
