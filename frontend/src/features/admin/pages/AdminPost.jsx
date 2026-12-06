import React, { useEffect, useState } from "react";
import { blogService } from "../adminServices/adminServices";
import { toast } from "react-toastify";
import {
  FiEdit2,
  FiTrash2,
  FiX,
  FiFileText,
  FiTag,
  FiImage,
  FiCheck,
  FiBookOpen,
} from "react-icons/fi";

function AdminPost() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editId, setEditId] = useState(null);
  const [updating, setUpdating] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    image: "",
    category: "",
  });

  // GET ALL BLOGS
  const getBlogs = async () => {
    try {
      setLoading(true);
      const response = await blogService.getblog();
      setBlogs(response.posts || response);
    } catch (error) {
      console.log(error);
      toast.error("Failed to fetch blogs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getBlogs();
  }, []);

  // DELETE BLOG
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this blog?")) {
      return;
    }

    try {
      await blogService.deleteBlog(id);
      toast.success("Blog deleted successfully");
      setBlogs((prev) => prev.filter((blog) => blog._id !== id));
    } catch (error) {
      console.log(error);
      toast.error("Failed to delete blog");
    }
  };

  // OPEN EDIT MODAL
  const handleEdit = (blog) => {
    setEditId(blog._id);
    setFormData({
      title: blog.title || "",
      description: blog.description || "",
      image: blog.image || "",
      category: blog.category || "",
    });
  };

  // INPUT CHANGE
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // CLOSE MODAL
  const handleCancel = () => {
    setEditId(null);
    setFormData({
      title: "",
      description: "",
      image: "",
      category: "",
    });
  };

  // UPDATE BLOG
  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      setUpdating(true);
      const response = await blogService.updateBlog(editId, formData);

      if (response.message === "success") {
        toast.success("Blog updated successfully");
        setEditId(null);
        getBlogs();
      } else {
        toast.error("Blog update failed");
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to update blog");
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Manage{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Blog Posts
            </span>
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Edit, update, or remove published articles across the platform.
          </p>
        </div>

        <div className="rounded-2xl border border-indigo-400/25 bg-indigo-500/10 px-5 py-2.5">
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-300">
            Total Posts:{" "}
          </span>
          <span className="text-lg font-extrabold text-white">
            {blogs.length}
          </span>
        </div>
      </div>

      {/* BLOG LIST */}
      {loading ? (
        <div className="py-20 text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-indigo-500 border-t-transparent mb-3" />
          <p className="text-sm text-slate-400">Loading blogs...</p>
        </div>
      ) : blogs.length === 0 ? (
        <div className="rounded-3xl border border-white/10 bg-[#0d1326]/80 p-16 text-center">
          <FiBookOpen className="mx-auto mb-3 text-4xl text-slate-500" />
          <p className="text-lg font-semibold text-white">No blogs found.</p>
          <p className="mt-1 text-sm text-slate-400">
            Create your first post to see it listed here.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {blogs.map((blog) => (
            <div
              key={blog._id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0d1326]/90 backdrop-blur-xl shadow-xl shadow-black/30 transition duration-300 hover:-translate-y-1 hover:border-indigo-500/50"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d1326] via-transparent to-transparent opacity-80" />
                <span className="absolute top-3.5 left-3.5 rounded-full border border-white/15 bg-[#060913]/80 backdrop-blur-md px-3.5 py-1 text-xs font-semibold text-cyan-300">
                  {blog.category || "General"}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h2 className="text-xl font-bold text-white line-clamp-2">
                  {blog.title}
                </h2>

                <p className="mt-2.5 flex-1 line-clamp-3 text-sm leading-relaxed text-slate-400">
                  {blog.description}
                </p>

                <div className="mt-6 flex gap-3 border-t border-white/10 pt-4">
                  <button
                    onClick={() => handleEdit(blog)}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600/20 hover:bg-indigo-600 text-indigo-300 hover:text-white border border-indigo-500/30 py-2.5 text-sm font-semibold transition cursor-pointer"
                  >
                    <FiEdit2 />
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(blog._id)}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-rose-500/15 hover:bg-rose-600 text-rose-300 hover:text-white border border-rose-500/30 py-2.5 text-sm font-semibold transition cursor-pointer"
                  >
                    <FiTrash2 />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* EDIT MODAL */}
      {editId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
          <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/15 bg-[#0d1326] p-6 shadow-2xl md:p-8">
            {/* CLOSE BUTTON */}
            <button
              type="button"
              onClick={handleCancel}
              className="absolute right-5 top-5 rounded-xl bg-white/5 p-2 text-slate-400 hover:bg-rose-500/20 hover:text-rose-400 transition cursor-pointer"
              aria-label="Close modal"
            >
              <FiX className="text-xl" />
            </button>

            <h2 className="text-2xl font-extrabold text-white">Update Blog</h2>
            <p className="mb-6 mt-1 text-sm text-slate-400">
              Modify your article details and save changes.
            </p>

            <form onSubmit={handleUpdate} className="space-y-5">
              {/* TITLE */}
              <div>
                <label className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
                  <FiFileText className="text-indigo-400" />
                  Blog Title
                </label>

                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Blog Title"
                  required
                  className="w-full rounded-xl border border-white/10 bg-[#060913]/90 p-3.5 text-sm text-white placeholder-slate-500 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>

              {/* CATEGORY */}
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
                  className="w-full rounded-xl border border-white/10 bg-[#060913]/90 p-3.5 text-sm text-white outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 cursor-pointer"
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

              {/* DESCRIPTION */}
              <div>
                <label className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
                  <FiFileText className="text-purple-400" />
                  Description
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Description"
                  rows="5"
                  required
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#060913]/90 p-3.5 text-sm text-white placeholder-slate-500 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>

              {/* IMAGE */}
              <div>
                <label className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
                  <FiImage className="text-indigo-400" />
                  Image URL
                </label>

                <input
                  type="url"
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  placeholder="Image URL"
                  required
                  className="w-full rounded-xl border border-white/10 bg-[#060913]/90 p-3.5 text-sm text-white placeholder-slate-500 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>

              {/* IMAGE PREVIEW */}
              {formData.image && (
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#060913]">
                  <img
                    src={formData.image}
                    alt="Preview"
                    className="h-44 w-full object-cover"
                  />
                </div>
              )}

              {/* BUTTONS */}
              <div className="flex gap-3 pt-3 border-t border-white/10">
                <button
                  type="submit"
                  disabled={updating}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 py-3 font-semibold text-white shadow-lg shadow-indigo-500/25 disabled:opacity-50 transition cursor-pointer"
                >
                  <FiCheck />
                  {updating ? "Updating..." : "Save Changes"}
                </button>

                <button
                  type="button"
                  onClick={handleCancel}
                  disabled={updating}
                  className="flex-1 rounded-xl border border-white/15 bg-white/[0.05] hover:bg-white/[0.1] py-3 font-semibold text-slate-300 transition cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminPost;