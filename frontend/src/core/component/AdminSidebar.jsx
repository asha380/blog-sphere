import { NavLink, Link, useNavigate } from "react-router-dom";
import {
  FiGrid,
  FiFileText,
  FiPlusSquare,
  FiFolder,
  FiMessageSquare,
  FiUsers,
  FiSettings,
  FiExternalLink,
  FiLogOut,
  FiCompass,
} from "react-icons/fi";
import { HiX } from "react-icons/hi";

const menuItems = [
  { name: "Dashboard", icon: FiGrid, href: "/admin", end: true },
  { name: "All Posts", icon: FiFileText, href: "/admin/posts" },
  { name: "Create Post", icon: FiPlusSquare, href: "/admin/create-post" },
  { name: "Categories", icon: FiFolder, href: "/admin/categories" },
  { name: "Comments", icon: FiMessageSquare, href: "/admin/comments" },
  { name: "Users", icon: FiUsers, href: "/admin/users" },
  { name: "Settings", icon: FiSettings, href: "/admin/settings" },
];

export default function AdminSidebar({ isOpen, onClose }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={`fixed top-0 left-0 z-50 h-screen w-68
          bg-[#090e1d]/95 backdrop-blur-2xl border-r border-white/10 text-white flex flex-col
          transition-transform duration-300
          lg:translate-x-0 lg:static lg:z-auto
          ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Logo */}
        <div className="h-20 flex items-center justify-between px-6 border-b border-white/10">
          <Link to="/admin" onClick={onClose} className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-cyan-500 flex items-center justify-center shadow-lg shadow-indigo-500/30 group-hover:scale-105 transition-transform">
              <FiCompass className="text-white text-lg" />
            </div>
            <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-white via-indigo-200 to-cyan-300 bg-clip-text text-transparent">
              BlogAdmin
            </span>
          </Link>

          <button
            onClick={onClose}
            className="lg:hidden p-1.5 rounded-lg bg-white/5 text-slate-400 hover:text-white"
            aria-label="Close sidebar"
          >
            <HiX className="text-xl" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-4 py-6 space-y-1.5">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-500 px-3 mb-3">
            Main Menu
          </p>

          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.name}
                to={item.href}
                end={item.end}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/25"
                      : "text-slate-400 hover:bg-white/[0.05] hover:text-white"
                  }`
                }
              >
                <Icon className="text-lg shrink-0" />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Bottom section */}
        <div className="p-4 border-t border-white/10 space-y-2">
          <Link
            to="/"
            onClick={onClose}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-300 bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 transition"
          >
            <FiExternalLink className="text-cyan-400 text-base" />
            <span>View Live Site</span>
          </Link>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-rose-400 bg-rose-500/10 hover:bg-rose-500 hover:text-white border border-rose-500/20 transition cursor-pointer"
          >
            <FiLogOut className="text-base" />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}