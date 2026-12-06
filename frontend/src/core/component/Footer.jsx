import { Link } from "react-router-dom";
import { FiCompass, FiMail, FiPhone, FiArrowUpRight } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="relative z-10 bg-[#04060e] border-t border-white/10 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-cyan-500 flex items-center justify-center shadow-md shadow-indigo-500/25">
                <FiCompass className="text-white text-lg" />
              </div>
              <span className="text-xl font-extrabold bg-gradient-to-r from-white via-indigo-200 to-cyan-300 bg-clip-text text-transparent">
                BlogSphere
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Discover bold perspectives, deep tech insights, and inspiring stories crafted for curious minds.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold tracking-wide text-sm uppercase mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-indigo-400 transition flex items-center gap-1">
                  Home <FiArrowUpRight className="text-xs opacity-60" />
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-indigo-400 transition flex items-center gap-1">
                  Explore Blogs <FiArrowUpRight className="text-xs opacity-60" />
                </Link>
              </li>
              <li>
                <Link to="/create-blog" className="hover:text-indigo-400 transition flex items-center gap-1">
                  Write a Story <FiArrowUpRight className="text-xs opacity-60" />
                </Link>
              </li>
              <li>
                <Link to="/chatbot" className="hover:text-cyan-400 transition flex items-center gap-1">
                  AI Assistant <FiArrowUpRight className="text-xs opacity-60" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Topics */}
          <div>
            <h3 className="text-white font-semibold tracking-wide text-sm uppercase mb-4">
              Trending Topics
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li className="hover:text-slate-200 transition cursor-default">Artificial Intelligence</li>
              <li className="hover:text-slate-200 transition cursor-default">Web Engineering</li>
              <li className="hover:text-slate-200 transition cursor-default">UI/UX & Product Design</li>
              <li className="hover:text-slate-200 transition cursor-default">Startup & Growth</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold tracking-wide text-sm uppercase mb-4">
              Connect
            </h3>
            <div className="space-y-3 text-sm">
              <p className="flex items-center gap-2.5 text-slate-300">
                <FiMail className="text-indigo-400 shrink-0" />
                info@blogsphere.io
              </p>
              <p className="flex items-center gap-2.5 text-slate-300">
                <FiPhone className="text-cyan-400 shrink-0" />
                +92 300 1234567
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} BlogSphere. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-slate-300 transition">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-slate-300 transition">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}