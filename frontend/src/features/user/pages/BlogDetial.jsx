import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  createComment,
  getBlogDetial,
  getComment,
} from "../homeService/homeService";
import {
  FiArrowLeft,
  FiHeart,
  FiMessageSquare,
  FiCalendar,
  FiSend,
  FiClock,
} from "react-icons/fi";

function BlogDetial() {
  const params = useParams();

  const [blogDetial, setBlogDetial] = useState({});
  const [showComments, setShowComments] = useState(true);
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]);
  const [commentLoading, setCommentLoading] = useState(true);
  const [posting, setPosting] = useState(false);
  const [error, setError] = useState("");

  // Get blog details
  const getBlogDetil = async () => {
    try {
      const response = await getBlogDetial(params.id);
      if (response.message === "success") {
        setBlogDetial(response.post);
      }
    } catch (e) {
      console.log("Blog error:", e);
    }
  };

  // Get comments
  const getComments = async () => {
    try {
      const response = await getComment(params.id);
      if (response.message === "success") {
        setComments(response.comments || []);
      }
    } catch (e) {
      console.log("Comment error:", e);
    } finally {
      setCommentLoading(false);
    }
  };

  useEffect(() => {
    setCommentLoading(true);
    getBlogDetil();
    getComments();
  }, [params.id]);

  // Auto refresh comments every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      getComments();
    }, 5000);

    return () => clearInterval(interval);
  }, [params.id]);

  // Add comment
  const handleComment = async (e) => {
    e.preventDefault();
    if (!comment.trim() || posting) return;

    setPosting(true);
    setError("");

    try {
      const response = await createComment(params.id, comment.trim());

      if (response.message === "success") {
        setComment("");
        await getComments();
        setBlogDetial((prev) => ({
          ...prev,
          commentCount: (prev.commentCount || 0) + 1,
        }));
      } else {
        setError(response.message || "Unable to post comment");
      }
    } catch (e) {
      console.log("Comment error:", e);
      setError("Something went wrong. Please try again.");
    } finally {
      setPosting(false);
    }
  };

  return (
    <div className="min-h-screen py-10 md:py-16 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-indigo-400 transition mb-8 group"
        >
          <FiArrowLeft className="group-hover:-translate-x-1 transition-transform" />
          Back to All Articles
        </Link>

        {/* Blog Header */}
        <header className="mb-8">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="px-3.5 py-1 rounded-full text-xs font-semibold bg-indigo-500/15 text-indigo-300 border border-indigo-400/30">
              {blogDetial.category || "Featured Article"}
            </span>

            {blogDetial.createdAt && (
              <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-slate-400">
                <FiCalendar className="text-cyan-400" />
                {new Date(blogDetial.createdAt).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-[1.15] mb-6">
            {blogDetial.title}
          </h1>

          {/* Top Stats Bar */}
          <div className="flex flex-wrap items-center gap-4 text-sm">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/25 text-rose-300 font-medium">
              <FiHeart className="fill-rose-500 text-rose-500" />
              {blogDetial.likeCount || 0} Likes
            </span>

            <button
              onClick={() => setShowComments(!showComments)}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-slate-200 font-medium transition cursor-pointer"
            >
              <FiMessageSquare className="text-cyan-400" />
              {blogDetial.commentCount || comments.length || 0} Comments
            </button>
          </div>
        </header>

        {/* Hero Image */}
        {blogDetial.image && (
          <div className="relative w-full mb-10 rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-black/50">
            <img
              src={blogDetial.image}
              alt={blogDetial.title || "Blog"}
              className="w-full max-h-[520px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#060913]/60 via-transparent to-transparent pointer-events-none" />
          </div>
        )}

        {/* Article Body */}
        <article className="bg-[#0d1326]/75 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-10 shadow-xl">
          <p className="text-slate-200 text-base sm:text-lg leading-8 sm:leading-9 whitespace-pre-line">
            {blogDetial.description}
          </p>
        </article>

        {/* Interaction Divider Bar */}
        <div className="border-y border-white/10 py-5 my-12 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-slate-300 font-medium">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.04] border border-white/10">
              <FiHeart className="text-rose-500 fill-rose-500" />
              {blogDetial.likeCount || 0} Likes
            </span>
          </div>

          <button
            onClick={() => setShowComments(!showComments)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-lg shadow-indigo-500/25 transition cursor-pointer"
          >
            <FiMessageSquare />
            {showComments ? "Hide Discussion" : "Join Discussion"}
          </button>
        </div>

        {/* Comments Section */}
        {showComments && (
          <section className="mt-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
                Discussion
                <span className="px-2.5 py-0.5 text-sm rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-400/30">
                  {comments.length}
                </span>
              </h2>

              <span className="inline-flex items-center gap-2 text-xs font-medium text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-3 py-1 rounded-full">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                Live updates
              </span>
            </div>

            {/* Add Comment Form */}
            <form
              onSubmit={handleComment}
              className="bg-[#0d1326]/90 backdrop-blur-xl border border-white/10 focus-within:border-indigo-500/50 rounded-2xl p-5 shadow-xl mb-8 transition"
            >
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share your thoughts or ask a question..."
                rows="3"
                className="w-full bg-transparent resize-none outline-none text-slate-100 placeholder-slate-500 text-sm sm:text-base"
              />

              {error && (
                <p className="text-rose-400 text-sm mt-2 bg-rose-500/10 border border-rose-500/20 px-3 py-1.5 rounded-lg">
                  {error}
                </p>
              )}

              <div className="flex flex-wrap justify-between items-center gap-3 mt-4 border-t border-white/10 pt-4">
                <span className="text-xs text-slate-500">
                  Keep the conversation constructive and respectful.
                </span>

                <button
                  type="submit"
                  disabled={!comment.trim() || posting}
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-sm font-semibold px-6 py-2.5 rounded-xl shadow-lg shadow-indigo-500/25 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
                >
                  <FiSend />
                  {posting ? "Posting..." : "Post Comment"}
                </button>
              </div>
            </form>

            {/* Comments List */}
            <div className="space-y-4">
              {commentLoading ? (
                <div className="text-center py-12 text-slate-400 bg-white/[0.02] rounded-2xl border border-white/10">
                  Loading comments...
                </div>
              ) : comments.length === 0 ? (
                <div className="bg-white/[0.02] rounded-2xl p-10 text-center border border-white/10">
                  <FiMessageSquare className="mx-auto text-3xl text-slate-500 mb-3" />
                  <h3 className="font-semibold text-white">No comments yet</h3>
                  <p className="text-sm text-slate-400 mt-1">
                    Be the first to start the conversation!
                  </p>
                </div>
              ) : (
                comments.map((val, index) => {
                  const userName = val.userId?.name || "Anonymous";
                  return (
                    <div
                      key={val._id || index}
                      className="bg-[#0d1326]/70 backdrop-blur-md border border-white/10 hover:border-white/20 rounded-2xl p-5 transition"
                    >
                      <div className="flex items-start gap-3.5">
                        <div className="w-10 h-10 shrink-0 rounded-full bg-gradient-to-tr from-indigo-600 to-cyan-500 text-white flex items-center justify-center font-bold uppercase shadow-md">
                          {userName.charAt(0)}
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h4 className="font-semibold text-white text-sm sm:text-base">
                              {userName}
                            </h4>

                            {val.createdAt && (
                              <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                                <FiClock className="text-indigo-400" />
                                {new Date(val.createdAt).toLocaleString()}
                              </span>
                            )}
                          </div>

                          <p className="text-slate-300 text-sm sm:text-base mt-2.5 leading-7 whitespace-pre-line break-words">
                            {val.comment}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

export default BlogDetial;