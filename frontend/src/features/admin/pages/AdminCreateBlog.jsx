import React, { useState } from "react";
import { toast } from "react-toastify";
import { useNavigate, Link } from "react-router-dom";
import { blogService } from "../adminServices/adminServices";
import {
  FiEdit3,
  FiTag,
  FiFileText,
  FiImage,
  FiSend,
  FiArrowLeft,
} from "react-icons/fi";

function AdminCreateBlog() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    image: "",
    category: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await blogService.createblog(formData);
      console.log(response);

      if (response.message === "success") {
        toast.success("Blog created successfully!");
        navigate("/admin/posts");
      } else {
        toast.error("Blog creation failed!");
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong!");
    }
  };

  return (
    <div className="py-4 px-2 sm:px-4">
      <div className="mx-auto max-w-3xl">
        <Link
          to="/admin/posts"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-indigo-400 transition mb-6 group"
        >
          <FiArrowLeft className="group-hover:-translate-x-1 transition-transform" />
          Back to All Posts
        </Link>

        <div className="rounded-3xl border border-white/10 bg-[#0d1326]/90 backdrop-blur-xl p-6 sm:p-10 shadow-2xl shadow-black/50">
          <div className="mb-8 border-b border-white/10 pb-6">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-3">
              <FiEdit3 className="text-cyan-400" />
              Admin Publisher
            </span>

            <h1 className="text-3xl font-extrabold text-white">
              Create{" "}
              <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                New Blog Post
              </span>
            </h1>

            <p className="mt-2 text-sm text-slate-400">
              Publish a new featured article directly to the BlogSphere feed.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title */}
            <div>
              <label className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
                <FiEdit3 className="text-indigo-400" />
                Blog Title
              </label>

              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter blog title..."
                required
                className="w-full rounded-xl border border-white/10 bg-[#060913]/85 px-4 py-3.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>

            {/* Category */}
            <div>
              <label className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
                <FiTag className="text-cyan-400" />
                Category
              </label>

              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className="w-full cursor-pointer rounded-xl border border-white/10 bg-[#060913]/85 px-4 py-3.5 text-sm text-white outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              >
                <option value="" className="bg-[#0d1326]">Select Category</option>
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

            {/* Image + Live Preview */}
            <div>
              <label className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
                <FiImage className="text-purple-400" />
                Cover Image URL
              </label>

              <input
                type="url"
                name="image"
                value={formData.image}
                onChange={handleChange}
                placeholder="https://images.unsplash.com/..."
                required
                className="w-full rounded-xl border border-white/10 bg-[#060913]/85 px-4 py-3.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              />

              {formData.image && (
                <div className="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-[#060913]">
                  <img
                    src={formData.image}
                    alt="Preview"
                    onError={(e) => (e.currentTarget.style.display = "none")}
                    onLoad={(e) => (e.currentTarget.style.display = "block")}
                    className="h-48 w-full object-cover"
                  />
                </div>
              )}
            </div>

            {/* Description */}
            <div>
              <label className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
                <FiFileText className="text-indigo-400" />
                Description
              </label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Write your blog content..."
                rows="6"
                required
                className="w-full resize-none rounded-xl border border-white/10 bg-[#060913]/85 px-4 py-3.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 leading-relaxed"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 hover:from-indigo-500 hover:to-purple-500 py-4 font-semibold text-white shadow-xl shadow-indigo-500/30 transition cursor-pointer"
            >
              <FiSend />
              Publish Blog
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AdminCreateBlog;