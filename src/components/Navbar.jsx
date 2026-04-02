import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { FiMenu, FiX, FiLogOut, FiUser } from "react-icons/fi";
import { BsCreditCard } from "react-icons/bs";
import { MdDashboard, MdCreditCard, MdAdminPanelSettings } from "react-icons/md";

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const role = user?.role;
  const displayName = user?.name?.trim()?.split(/\s+/)[0] || "User";

  const queryParams = new URLSearchParams(location.search);
  const asUserId = queryParams.get("asUserId");
  const asUserName = queryParams.get("asUserName");
  const asUserRole = queryParams.get("asUserRole");
  const isAdminViewMode = role === "ADMIN" && !!asUserId;
  const adminViewQuery = isAdminViewMode
    ? `?asUserId=${encodeURIComponent(asUserId)}&asUserName=${encodeURIComponent(asUserName || "")}&asUserRole=${encodeURIComponent(asUserRole || "")}`
    : "";
  const dashboardLink = `/dashboard${adminViewQuery}`;
  const transactionsLink = `/transactions${adminViewQuery}`;

  const canAccessDashboard = role === "ANALYST" || role === "ADMIN";
  const canAccessTransactions = role === "VIEWER" || role === "ANALYST" || role === "ADMIN";
  const canAccessUsers = role === "ADMIN";

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    logout();
    window.location.href = "/login";
  };

  return (
    <nav className="bg-gradient-to-r from-slate-900 to-slate-800 text-white shadow-lg sticky top-0 z-50 border-b border-blue-600/20">
      <div className="w-full px-1 sm:px-2 md:px-3 py-3 flex items-center justify-between">
        {/* Logo Section - Left */}
        <Link to="/" className="flex items-center gap-2.5 font-bold hover:text-blue-400 transition flex-shrink-0">
          <BsCreditCard className="text-3xl text-blue-500" />
          <span className="text-2xl bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent hidden sm:inline">FinTrack</span>
        </Link>

        {/* Right Section - All navigation items */}
        <div className="flex items-center gap-2 ml-auto">
          {/* Desktop Navigation - Show for authenticated users */}
          {isAuthenticated && (
            <div className="hidden lg:flex items-center gap-2">
              {canAccessDashboard && (
                <Link
                  to={dashboardLink}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition whitespace-nowrap ${
                    isActive("/dashboard")
                      ? "bg-blue-600 text-white"
                      : "text-gray-400 hover:text-white hover:bg-slate-700/50"
                  }`}
                >
                  <MdDashboard className="text-base" />
                  Dashboard
                </Link>
              )}
              {canAccessTransactions && (
                <Link
                  to={transactionsLink}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition whitespace-nowrap ${
                    isActive("/transactions")
                      ? "bg-blue-600 text-white"
                      : "text-gray-400 hover:text-white hover:bg-slate-700/50"
                  }`}
                >
                  <MdCreditCard className="text-base" />
                  Transactions
                </Link>
              )}
              {canAccessUsers && (
                <Link
                  to="/users"
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition whitespace-nowrap ${
                    isActive("/users")
                      ? "bg-blue-600 text-white"
                      : "text-gray-400 hover:text-white hover:bg-slate-700/50"
                  }`}
                >
                  <MdAdminPanelSettings className="text-base" />
                  Users
                </Link>
              )}
            </div>
          )}

          {/* Desktop Menu */}
          {isAuthenticated ? (
            <div className="hidden sm:flex items-center gap-2">
              <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl border border-blue-500/30 bg-slate-800/70 backdrop-blur-sm">
                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 text-white flex items-center justify-center text-sm font-bold">
                  {displayName?.charAt(0)?.toUpperCase() || <FiUser />}
                </div>
                <div className="leading-tight">
                  <div className="text-xs text-slate-400">Signed in as</div>
                  <div className="text-sm font-semibold text-white max-w-[140px] truncate">{displayName}</div>
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-wide px-2 py-1 rounded-md bg-blue-600/20 text-blue-300 border border-blue-500/30">
                  {user?.role}
                </span>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-3 py-2 rounded-lg text-sm font-medium transition whitespace-nowrap"
              >
                <FiLogOut className="text-base" />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <div className="hidden sm:flex gap-2">
              <Link
                to="/login"
                className="hover:text-blue-400 px-3 py-2 rounded-lg text-sm font-medium transition"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="bg-blue-600 hover:bg-blue-700 px-3 py-2 rounded-lg text-sm font-medium transition"
              >
                Sign Up
              </Link>
            </div>
          )}

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-2xl text-blue-400 p-1"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-800 border-t border-blue-600/20 p-3 space-y-1">
          {isAuthenticated && (
            <>
              <div className="text-xs text-gray-500 font-semibold px-3 py-2">NAVIGATION</div>
              {canAccessDashboard && (
                <Link
                  to={dashboardLink}
                  className={`flex items-center gap-2 block px-3 py-2 rounded-lg text-sm font-medium transition ${
                    isActive("/dashboard")
                      ? "bg-blue-600 text-white"
                      : "text-gray-400 hover:text-white hover:bg-slate-700/50"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <MdDashboard className="text-base" />
                  Dashboard
                </Link>
              )}
              {canAccessTransactions && (
                <Link
                  to={transactionsLink}
                  className={`flex items-center gap-2 block px-3 py-2 rounded-lg text-sm font-medium transition ${
                    isActive("/transactions")
                      ? "bg-blue-600 text-white"
                      : "text-gray-400 hover:text-white hover:bg-slate-700/50"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <MdCreditCard className="text-base" />
                  Transactions
                </Link>
              )}
              {canAccessUsers && (
                <Link
                  to="/users"
                  className={`flex items-center gap-2 block px-3 py-2 rounded-lg text-sm font-medium transition ${
                    isActive("/users")
                      ? "bg-blue-600 text-white"
                      : "text-gray-400 hover:text-white hover:bg-slate-700/50"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <MdAdminPanelSettings className="text-base" />
                  Users
                </Link>
              )}
              <div className="border-t border-slate-700 my-2 pt-2">
                <div className="text-xs text-gray-500 font-semibold px-3 py-2">ACCOUNT</div>
                <div className="mx-2 mb-2 px-3 py-2 rounded-lg bg-slate-700/40 border border-slate-600/40 flex items-center gap-2">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 text-white flex items-center justify-center text-sm font-bold">
                    {displayName?.charAt(0)?.toUpperCase() || <FiUser />}
                  </div>
                  <div className="leading-tight">
                    <div className="text-xs text-slate-400">Signed in as</div>
                    <div className="text-sm font-semibold text-white">{displayName}</div>
                  </div>
                  <span className="ml-auto text-[10px] font-semibold uppercase tracking-wide px-2 py-1 rounded-md bg-blue-600/20 text-blue-300 border border-blue-500/30">
                    {user?.role}
                  </span>
                </div>
                <button
                  onClick={() => {
                    handleLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 px-3 py-2 rounded-lg text-sm font-medium transition mt-2"
                >
                  <FiLogOut />
                  Logout
                </button>
              </div>
            </>
          )}
          {!isAuthenticated && (
            <>
              <Link
                to="/login"
                className="block hover:text-blue-400 px-3 py-2 rounded-lg text-sm text-center font-medium transition"
                onClick={() => setMobileMenuOpen(false)}
              >
                Login
              </Link>
              <Link
                to="/register"
                className="block bg-blue-600 hover:bg-blue-700 px-3 py-2 rounded-lg text-sm text-center font-medium transition"
                onClick={() => setMobileMenuOpen(false)}
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
