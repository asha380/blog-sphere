import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { blogService, userService } from "../adminServices/adminServices";
import {
  FiFileText,
  FiUsers,
  FiHeart,
  FiPlusCircle,
  FiArrowRight,
  FiTrendingUp,
  FiLayers,
} from "react-icons/fi";

function AdminHome() {
  const [blogs, setBlogs] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const [blogRes, userRes] = await Promise.all([
          blogService.getblog().catch(() => ({ posts: [] })),
          userService.getUser().catch(() => ({ users: [] })),
        ]);

        const fetchedBlogs = blogRes.posts || (Array.isArray(blogRes) ? blogRes : []);
        const fetchedUsers =
          userRes.users || userRes.data || (Array.isArray(userRes) ? userRes : []);

        setBlogs(fetchedBlogs);
        setUsers(fetchedUsers);
      } catch (error) {
        console.log("Dashboard error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const totalLikes = blogs.reduce((acc, b) => acc + (b.likeCount || 0), 0);

  const stats = [
    {
      label: "Total Publications",
      value: loading ? "..." : blogs.length,
      icon: FiFileText,
      gradient: "from-indigo-600 to-blue-500",
      glow: "shadow-indigo-500/20",
    },
    {
      label: "Registered Members",
      value: loading ? "..." : users.length,
      icon: FiUsers,
      gradient: "from-purple-600 to-pink-500",
      glow: "shadow-purple-500/20",
    },
    {
      label: "Total Engagement",
      value: loading ? "..." : `${totalLikes} Likes`,
      icon: FiHeart,
      gradient: "from-cyan-500 to-teal-500",
      glow: "shadow-cyan-500/20",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-[#0d1326] via-[#131b38] to-[#0d1326] p-7 sm:p-10 shadow-2xl">
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-indigo-600/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 left-1/3 h-64 w-64 rounded-full bg-cyan-500/15 blur-3xl" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-3">
              <FiTrendingUp className="text-cyan-400" />
              Overview & Analytics
            </span>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Welcome back,{" "}
              <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                Admin
              </span>
            </h1>

            <p className="mt-2 max-w-xl text-sm sm:text-base text-slate-400">
              Monitor platform activity, publish new articles, and manage your growing community from one workspace.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/admin/create-post"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-indigo-500/25 transition"
            >
              <FiPlusCircle className="text-lg" />
              Create New Post
            </Link>

            <Link
              to="/admin/posts"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] hover:bg-white/[0.1] px-6 py-3.5 text-sm font-semibold text-white transition"
            >
              Manage Posts
              <FiArrowRight />
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="rounded-3xl border border-white/10 bg-[#0d1326]/85 backdrop-blur-xl p-6 shadow-xl transition hover:border-indigo-500/40"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    {item.label}
                  </p>
                  <h2 className="mt-2 text-3xl font-extrabold text-white">
                    {item.value}
                  </h2>
                </div>

                <div
                  className={`flex h-13 w-13 items-center justify-center rounded-2xl bg-gradient-to-tr ${item.gradient} text-white shadow-lg ${item.glow}`}
                >
                  <Icon className="text-2xl" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Posts Preview */}
      <div className="rounded-3xl border border-white/10 bg-[#0d1326]/85 backdrop-blur-xl p-6 sm:p-8 shadow-xl">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <FiLayers className="text-indigo-400 text-xl" />
            <h2 className="text-xl font-bold text-white">Recent Publications</h2>
          </div>

          <Link
            to="/admin/posts"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-400 hover:text-cyan-300 transition"
          >
            View All <FiArrowRight />
          </Link>
        </div>

        {loading ? (
          <p className="py-8 text-center text-sm text-slate-400">
            Loading recent posts...
          </p>
        ) : blogs.length === 0 ? (
          <p className="py-8 text-center text-sm text-slate-400">
            No blog posts published yet.
          </p>
        ) : (
          <div className="divide-y divide-white/10">
            {blogs.slice(0, 5).map((blog) => (
              <div
                key={blog._id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-4 first:pt-0 last:pb-0"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="h-14 w-20 shrink-0 rounded-xl object-cover border border-white/10"
                  />
                  <div className="min-w-0">
                    <h3 className="truncate font-semibold text-white">
                      {blog.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      {blog.category || "General"} •{" "}
                      {blog.createdAt
                        ? new Date(blog.createdAt).toLocaleDateString()
                        : "Recently"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 self-end sm:self-center">
                  <span className="rounded-full bg-rose-500/10 border border-rose-500/25 px-3 py-1 text-xs font-medium text-rose-300">
                    ♥ {blog.likeCount || 0}
                  </span>
                  <Link
                    to="/admin/posts"
                    className="rounded-lg bg-white/[0.05] hover:bg-indigo-600/20 border border-white/10 px-3.5 py-1.5 text-xs font-semibold text-slate-200 hover:text-indigo-300 transition"
                  >
                    Manage
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminHome;