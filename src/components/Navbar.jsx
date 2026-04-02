import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { FiMenu, FiX, FiLogOut } from "react-icons/fi";
import { BsCreditCard } from "react-icons/bs";
import { MdDashboard, MdCreditCard, MdAdminPanelSettings } from "react-icons/md";

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const role = user?.role;
  const displayName = user?.name?.trim()?.split(/\s+/)[0] || "User";
  const fullName = user?.name || displayName;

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
    setSidebarOpen(false);
    window.location.href = "/login";
  };

  const navLinkClass = (path) =>
    `flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition whitespace-nowrap ${
      isActive(path)
        ? "bg-blue-600 text-white"
        : "text-gray-400 hover:text-white hover:bg-slate-700/50"
    }`;

  const mobileLinkClass = (path) =>
    `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
      isActive(path)
        ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
        : "text-gray-300 hover:bg-slate-700/50 hover:text-white"
    }`;

  return (
    <>
      {/* ─── Top Navbar ─────────────────────────────────────────────────────── */}
      <nav className="bg-gradient-to-r from-slate-900 to-slate-800 text-white shadow-lg sticky top-0 z-50 border-b border-blue-600/20">
        <div className="w-full px-4 py-3 flex items-center justify-between gap-4">

          {/* Left: Logo only */}
          <Link
            to="/"
            className="flex items-center gap-2 font-bold hover:text-blue-400 transition flex-shrink-0"
          >
            <BsCreditCard className="text-2xl text-blue-500" />
            <span className="text-xl bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent font-bold">
              FinTrack
            </span>
          </Link>

          {/* Right: Nav Links + User info + Logout (desktop) + Hamburger (mobile) */}
          <div className="flex items-center gap-2 flex-shrink-0 ml-auto">
            {/* Desktop Nav Links — right side, 3rd last from right */}
            {isAuthenticated && (
              <div className="hidden lg:flex items-center gap-1 mr-1">
                {canAccessDashboard && (
                  <Link to={dashboardLink} className={navLinkClass("/dashboard")}>
                    <MdDashboard className="text-base" /> Dashboard
                  </Link>
                )}
                {canAccessTransactions && (
                  <Link to={transactionsLink} className={navLinkClass("/transactions")}>
                    <MdCreditCard className="text-base" /> Transactions
                  </Link>
                )}
                {canAccessUsers && (
                  <Link to="/users" className={navLinkClass("/users")}>
                    <MdAdminPanelSettings className="text-base" /> Users
                  </Link>
                )}
              </div>
            )}
            {/* Desktop: User info + Logout */}
            {isAuthenticated ? (
              <div className="hidden lg:flex items-center gap-2">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-blue-500/30 bg-slate-800/70">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-sm font-bold flex-shrink-0">
                    {displayName.charAt(0).toUpperCase()}
                  </div>
                  <div className="leading-tight hidden xl:block">
                    <div className="text-xs text-slate-400">Signed in as</div>
                    <div className="text-sm font-semibold text-white max-w-[120px] truncate">{displayName}</div>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wide px-2 py-1 rounded-md bg-blue-600/20 text-blue-300 border border-blue-500/30">
                    {role}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-3 py-2 rounded-lg text-sm font-medium transition"
                >
                  <FiLogOut /> <span className="hidden xl:inline">Logout</span>
                </button>
              </div>
            ) : (
              <div className="hidden lg:flex gap-2">
                <Link to="/login" className="hover:text-blue-400 px-3 py-2 rounded-lg text-sm font-medium transition">Login</Link>
                <Link to="/register" className="bg-blue-600 hover:bg-blue-700 px-3 py-2 rounded-lg text-sm font-medium transition">Sign Up</Link>
              </div>
            )}

            {/* Mobile Hamburger */}
            <button
              className="lg:hidden p-2 rounded-lg text-blue-400 hover:text-blue-300 hover:bg-slate-700/50 transition"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
            >
              <FiMenu className="text-2xl" />
            </button>
          </div>
        </div>
      </nav>

      {/* ─── Mobile Backdrop ─────────────────────────────────────────────────── */}
      <div
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] lg:hidden transition-opacity duration-300 ${
          sidebarOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setSidebarOpen(false)}
      />

      {/* ─── Mobile Sidebar — slides from LEFT ───────────────────────────────── */}
      <aside
        className={`fixed top-0 left-0 h-full w-72 max-w-[85vw] bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800 z-[70] lg:hidden flex flex-col transform transition-transform duration-300 ease-in-out shadow-2xl border-r border-blue-600/20 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Sidebar Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-blue-600/20">
          <div className="flex items-center gap-2.5">
            <BsCreditCard className="text-2xl text-blue-500" />
            <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
              FinTrack
            </span>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="text-gray-400 hover:text-white p-2 rounded-lg hover:bg-slate-700/60 transition"
            aria-label="Close menu"
          >
            <FiX className="text-xl" />
          </button>
        </div>

        {/* User Profile Card */}
        {isAuthenticated && (
          <div className="px-4 py-4 border-b border-blue-600/20">
            <div className="flex items-center gap-3 bg-slate-700/40 rounded-xl p-3 border border-slate-600/40">
              <div className="h-11 w-11 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white font-bold text-lg flex-shrink-0 shadow-lg">
                {displayName.charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] text-slate-400 mb-0.5">Signed in as</p>
                <p className="text-sm font-bold text-white truncate">{fullName}</p>
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wide px-2 py-1 rounded-md bg-blue-600/20 text-blue-300 border border-blue-500/30 flex-shrink-0">
                {role}
              </span>
            </div>
          </div>
        )}

        {/* Navigation Links */}
        <div className="flex-1 overflow-y-auto px-4 py-5">
          {isAuthenticated ? (
            <>
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-3 px-1">
                Navigation
              </p>
              <nav className="space-y-1">
                {canAccessDashboard && (
                  <Link
                    to={dashboardLink}
                    className={mobileLinkClass("/dashboard")}
                    onClick={() => setSidebarOpen(false)}
                  >
                    <MdDashboard className="text-lg flex-shrink-0" />
                    Dashboard
                  </Link>
                )}
                {canAccessTransactions && (
                  <Link
                    to={transactionsLink}
                    className={mobileLinkClass("/transactions")}
                    onClick={() => setSidebarOpen(false)}
                  >
                    <MdCreditCard className="text-lg flex-shrink-0" />
                    Transactions
                  </Link>
                )}
                {canAccessUsers && (
                  <Link
                    to="/users"
                    className={mobileLinkClass("/users")}
                    onClick={() => setSidebarOpen(false)}
                  >
                    <MdAdminPanelSettings className="text-lg flex-shrink-0" />
                    Users
                  </Link>
                )}
              </nav>
            </>
          ) : (
            <div className="space-y-2">
              <Link
                to="/login"
                className="block text-center px-4 py-3 rounded-xl text-sm font-semibold text-gray-300 hover:bg-slate-700/50 hover:text-white transition"
                onClick={() => setSidebarOpen(false)}
              >
                Login
              </Link>
              <Link
                to="/register"
                className="block text-center bg-blue-600 hover:bg-blue-700 px-4 py-3 rounded-xl text-sm font-semibold text-white transition"
                onClick={() => setSidebarOpen(false)}
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>

        {/* Logout Button at Bottom */}
        {isAuthenticated && (
          <div className="px-4 py-5 border-t border-blue-600/20">
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold py-3 rounded-xl transition-all duration-200 shadow-lg shadow-blue-600/20"
            >
              <FiLogOut className="text-base" />
              Logout
            </button>
          </div>
        )}
      </aside>
    </>
  );
};

export default Navbar;
