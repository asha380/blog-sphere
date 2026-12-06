import { useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { HiOutlineMenuAlt3, HiX } from "react-icons/hi";
import { FiLogOut, FiPlusCircle, FiCompass } from "react-icons/fi";
import { RiGeminiFill } from "react-icons/ri";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const links = [
    { name: "Home", href: "/" },
    { name: "Explore Blogs", href: "/blog" },
    { name: "AI Assistant", href: "/chatbot", isAI: true },
  ];

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav className="sticky top-0 z-50 bg-[#060913]/80 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-cyan-500 flex items-center justify-center shadow-lg shadow-indigo-500/30 group-hover:scale-105 transition-transform">
              <FiCompass className="text-white text-xl" />
            </div>
            <span className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-white via-indigo-200 to-cyan-300 bg-clip-text text-transparent">
              BlogSphere
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-2 bg-white/[0.03] border border-white/10 px-3 py-1.5 rounded-full">
            {links.map((link) => (
              <NavLink
                key={link.name}
                to={link.href}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-1.5 ${
                    isActive
                      ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md shadow-indigo-500/25"
                      : "text-slate-300 hover:text-white hover:bg-white/5"
                  }`
                }
              >
                {link.isAI && <RiGeminiFill className="text-cyan-400 text-base" />}
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* Desktop Action Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/create-blog"
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-white/5 hover:bg-white/10 border border-white/10 hover:border-indigo-500/50 transition-all"
            >
              <FiPlusCircle className="text-indigo-400 text-lg" />
              Create Blog
            </Link>

            <button
              onClick={logout}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-rose-300 bg-rose-500/10 hover:bg-rose-500 hover:text-white border border-rose-500/20 transition-all cursor-pointer"
            >
              <FiLogOut className="text-base" />
              Logout
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-slate-200 hover:text-white transition"
            aria-label="Toggle navigation"
            aria-expanded={isOpen}
          >
            {isOpen ? <HiX className="text-2xl" /> : <HiOutlineMenuAlt3 className="text-2xl" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-white/10 space-y-2">
            {links.map((link) => (
              <NavLink
                key={link.name}
                to={link.href}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium transition ${
                    isActive
                      ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white"
                      : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`
                }
              >
                {link.isAI && <RiGeminiFill className="text-cyan-400 text-lg" />}
                {link.name}
              </NavLink>
            ))}

            <div className="pt-2 flex flex-col gap-2">
              <Link
                to="/create-blog"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold text-white bg-indigo-600/20 border border-indigo-500/30"
              >
                <FiPlusCircle className="text-indigo-400 text-lg" />
                Create Blog
              </Link>

              <button
                onClick={() => {
                  setIsOpen(false);
                  logout();
                }}
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold text-rose-300 bg-rose-500/10 border border-rose-500/20"
              >
                <FiLogOut />
                Logout
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}