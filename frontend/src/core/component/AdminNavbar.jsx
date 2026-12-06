import { useState } from "react";
import { HiOutlineMenuAlt2 } from "react-icons/hi";
import { FiSearch, FiBell } from "react-icons/fi";

export default function AdminNavbar({ onMenuClick }) {
  const [search, setSearch] = useState("");

  return (
    <header className="h-20 bg-[#060913]/80 backdrop-blur-xl border-b border-white/10 flex items-center justify-between px-4 md:px-8">
      <div className="flex items-center gap-3.5">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-slate-200 hover:text-white transition"
          aria-label="Toggle sidebar"
        >
          <HiOutlineMenuAlt2 className="text-2xl" />
        </button>

        <div>
          <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
            Admin Command Center
          </h2>
          <p className="hidden sm:block text-xs text-slate-400">
            Manage content, community, and analytics
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Search Input */}
        <div className="hidden sm:flex items-center gap-2.5 w-52 lg:w-72 px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 focus-within:border-indigo-500/60 focus-within:bg-white/[0.06] transition">
          <FiSearch className="text-slate-400 shrink-0" />
          <input
            type="text"
            placeholder="Search posts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-transparent text-sm text-white placeholder-slate-500 outline-none"
          />
        </div>

        {/* Notifications */}
        <button
          className="relative p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-slate-300 hover:text-white transition cursor-pointer"
          aria-label="Notifications"
        >
          <FiBell className="text-lg" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-cyan-400 rounded-full ring-2 ring-[#060913]" />
        </button>

        {/* Admin Profile */}
        <div className="flex items-center gap-3 pl-2 border-l border-white/10">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-cyan-500 text-white flex items-center justify-center font-bold shadow-lg shadow-indigo-500/25">
            A
          </div>
          <div className="hidden md:block">
            <p className="text-sm font-semibold text-white">Admin User</p>
            <p className="text-xs text-indigo-300">Administrator</p>
          </div>
        </div>
      </div>
    </header>
  );
}