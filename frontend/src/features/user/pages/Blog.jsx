import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { blogsSearch } from "../homeService/homeService";
import {
  FiSearch,
  FiFilter,
  FiRotateCcw,
  FiArrowRight,
  FiCalendar,
  FiLayers,
  FiBookOpen,
} from "react-icons/fi";

function Blog() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Fetch blogs
  const searchblog = async () => {
    try {
      setLoading(true);
      const response = await blogsSearch(search, category);

      if (response.message === "success") {
        setBlogs(response.post || []);
      } else {
        setBlogs([]);
      }
    } catch (e) {
      console.log("Error:", e);
      setBlogs([]);
    } finally {
      setLoading(false);
    }
  };

  // Load all blogs initially
  useEffect(() => {
    searchblog();
  }, []);

  // Apply filters
  const handleFilter = (e) => {
    if (e) e.preventDefault();
    searchblog();
  };

  // Reset filters
  const handleReset = () => {
    setSearch("");
    setCategory("");

    const fetchAll = async () => {
      try {
        setLoading(true);
        const response = await blogsSearch("", "");

        if (response.message === "success") {
          setBlogs(response.post || []);
        } else {
          setBlogs([]);
        }
      } catch (e) {
        console.log("Error:", e);
        setBlogs([]);
      } finally {
        setLoading(false);
      }
    };

    fetchAll();
  };

  return (
    <div className="min-h-screen px-4 py-12 sm:px-6 lg:px-12">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-12 text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-400/30 text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-4">
            <FiLayers className="text-cyan-400" />
            Knowledge Archive
          </span>

          <h1 className="text-4xl font-extrabold tracking-tight text-white md:text-5xl">
            Explore All{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Publications
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-slate-400 text-sm sm:text-base">
            Search through curated tutorials, deep-dive tech articles, and inspiring stories across multiple categories.
          </p>
        </div>

        {/* Search and Filter Glass Panel */}
        <form
          onSubmit={handleFilter}
          className="mx-auto mb-14 max-w-4xl rounded-3xl border border-white/10 bg-[#0d1326]/85 backdrop-blur-xl p-6 shadow-2xl shadow-black/40"
        >
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {/* Search by Title */}
            <div>
              <label className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
                <FiSearch className="text-indigo-400" />
                Search by Title
              </label>

              <input
                type="text"
                placeholder="Type keywords to search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#060913]/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>

            {/* Category Filter */}
            <div>
              <label className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
                <FiFilter className="text-cyan-400" />
                Select Category
              </label>

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#060913]/80 px-4 py-3 text-sm text-white outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 cursor-pointer"
              >
                <option value="" className="bg-[#0d1326]">All Categories</option>
                <option value="Technology" className="bg-[#0d1326]">Technology</option>
                <option value="Programming" className="bg-[#0d1326]">Programming</option>
                <option value="Web Development" className="bg-[#0d1326]">Web Development</option>
                <option value="Lifestyle" className="bg-[#0d1326]">Lifestyle</option>
                <option value="Business" className="bg-[#0d1326]">Business</option>
                <option value="Education" className="bg-[#0d1326]">Education</option>
                <option value="Health" className="bg-[#0d1326]">Health</option>
                <option value="Travel" className="bg-[#0d1326]">Travel</option>
              </select>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end border-t border-white/10 pt-5">
            <button
              type="button"
              onClick={handleReset}
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-2.5 text-sm font-semibold text-slate-300 transition hover:bg-white/[0.1] hover:text-white disabled:opacity-50 cursor-pointer"
            >
              <FiRotateCcw />
              Reset Filters
            </button>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 px-7 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
            >
              <FiFilter />
              {loading ? "Applying..." : "Apply Filter"}
            </button>
          </div>
        </form>

        {/* Loading State */}
        {loading && (
          <div className="py-16 text-center">
            <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-indigo-500 border-t-transparent mb-3" />
            <p className="text-slate-400 text-sm">Fetching articles...</p>
          </div>
        )}

        {/* Blog Cards Grid */}
        {!loading && blogs.length > 0 && (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {blogs.map((blog) => {
              const blogId = blog._id || blog.id;
              return (
                <div
                  key={blogId}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0d1326]/90 backdrop-blur-xl shadow-xl shadow-black/30 transition duration-300 hover:-translate-y-1.5 hover:border-indigo-500/50"
                >
                  <div
                    onClick={() => blogId && navigate(`/blog/${blogId}`)}
                    className="relative h-56 overflow-hidden cursor-pointer"
                  >
                    <img
                      src={blog.image}
                      alt={blog.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0d1326] via-transparent to-transparent opacity-80" />

                    <span className="absolute top-4 left-4 rounded-full border border-white/15 bg-[#060913]/80 backdrop-blur-md px-3.5 py-1 text-xs font-semibold text-cyan-300">
                      {blog.category || "General"}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    {(blog.date || blog.createdAt) && (
                      <div className="mb-2.5 flex items-center gap-1.5 text-xs text-slate-400">
                        <FiCalendar className="text-indigo-400" />
                        <span>
                          {blog.date ||
                            new Date(blog.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    )}

                    <h2
                      onClick={() => blogId && navigate(`/blog/${blogId}`)}
                      className="mb-3 text-xl font-bold text-white transition group-hover:text-indigo-300 line-clamp-2 cursor-pointer"
                    >
                      {blog.title}
                    </h2>

                    <p className="mb-6 flex-1 text-sm leading-relaxed text-slate-400 line-clamp-3">
                      {blog.description}
                    </p>

                    <div className="border-t border-white/10 pt-4">
                      <button
                        onClick={() => blogId && navigate(`/blog/${blogId}`)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-400 transition hover:text-cyan-300 cursor-pointer"
                      >
                        Read Article
                        <FiArrowRight className="transition-transform group-hover:translate-x-1" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Empty State */}
        {!loading && blogs.length === 0 && (
          <div className="rounded-3xl border border-white/10 bg-white/[0.02] py-20 text-center">
            <FiBookOpen className="mx-auto mb-3 text-4xl text-slate-500" />
            <h2 className="text-xl font-semibold text-white">No blogs found</h2>
            <p className="mt-2 text-sm text-slate-400">
              Try searching with a different title or reset your category filter.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Blog;