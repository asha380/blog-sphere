import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { getBlog, likeBlog } from "../homeService/homeService";
import { Link, useNavigate } from "react-router-dom";
import { RiGeminiFill } from "react-icons/ri";
import { HiSparkles } from "react-icons/hi2";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  FiArrowRight,
  FiHeart,
  FiCalendar,
  FiBookOpen,
  FiTrendingUp,
  FiCpu,
  FiZap,
  FiCheckCircle,
} from "react-icons/fi";

function Hero3DCard({ latestBlog, onRead }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 200, damping: 25 });
  const mouseYSpring = useSpring(y, { stiffness: 200, damping: 25 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["12deg", "-12deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-12deg", "12deg"]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div
      style={{ perspective: 1200 }}
      className="relative flex items-center justify-center py-6"
    >
      {/* Ambient Glow Behind 3D Card */}
      <div className="absolute w-80 h-80 rounded-full bg-gradient-to-tr from-indigo-600/35 via-purple-600/25 to-cyan-500/30 blur-3xl pointer-events-none" />

      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-md rounded-3xl bg-[#0c1124]/85 backdrop-blur-2xl border border-white/15 p-6 shadow-[0_25px_70px_rgba(79,70,229,0.28)] cursor-pointer select-none"
      >
        {/* Top Window Controls + Live Tag */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-rose-500/80" />
            <span className="w-3 h-3 rounded-full bg-amber-400/80" />
            <span className="w-3 h-3 rounded-full bg-emerald-400/80" />
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-cyan-500/10 text-cyan-300 border border-cyan-400/25">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
            AI Studio Live
          </span>
        </div>

        {/* Preview Content */}
        <div
          style={{ transform: "translateZ(30px)" }}
          onClick={() => latestBlog && onRead(latestBlog._id)}
          className="mt-5 space-y-4"
        >
          <div className="relative h-44 rounded-2xl overflow-hidden border border-white/10 bg-gradient-to-br from-indigo-950 via-[#111836] to-cyan-950">
            {latestBlog?.image ? (
              <img
                src={latestBlog.image}
                alt={latestBlog.title}
                className="w-full h-full object-cover opacity-90"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                <FiCpu className="text-4xl text-cyan-400 mb-2" />
                <p className="text-xs text-indigo-200/80 font-medium">
                  Next-Gen AI Content Engine
                </p>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0c1124] via-transparent to-transparent" />
            <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-600/90 text-white">
              {latestBlog?.category || "Featured Insight"}
            </span>
          </div>

          <div>
            <h3 className="text-lg font-bold text-white line-clamp-1">
              {latestBlog?.title || "The Future of AI-Powered Publishing"}
            </h3>
            <p className="text-xs text-slate-400 mt-1.5 line-clamp-2 leading-relaxed">
              {latestBlog?.description ||
                "Generate outlines, refine ideas with Gemini AI, and publish interactive articles to a global community in seconds."}
            </p>
          </div>

          {/* Animated AI Progress Bar */}
          <div className="p-3 rounded-2xl bg-white/[0.04] border border-white/10">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="text-indigo-300 font-medium flex items-center gap-1.5">
                <RiGeminiFill className="text-cyan-400" /> AI Readability Score
              </span>
              <span className="text-emerald-400 font-bold">98%</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
              <motion.div
                initial={{ width: "20%" }}
                animate={{ width: "98%" }}
                transition={{ duration: 1.8, ease: "easeOut", delay: 0.4 }}
                className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400"
              />
            </div>
          </div>
        </div>

        {/* Floating Badge 1 (Top Right) */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
          style={{ transform: "translateZ(50px)" }}
          className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-[#101733]/95 backdrop-blur-xl border border-indigo-400/30 shadow-xl absolute -top-5 -right-6"
        >
          <FiCheckCircle className="text-emerald-400 text-base" />
          <span className="text-xs font-semibold text-white">
            AI Co-Writer Ready
          </span>
        </motion.div>

        {/* Floating Badge 2 (Bottom Left) */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          style={{ transform: "translateZ(50px)" }}
          className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-[#101733]/95 backdrop-blur-xl border border-cyan-400/30 shadow-xl absolute -bottom-5 -left-6"
        >
          <FiZap className="text-cyan-400 text-base" />
          <span className="text-xs font-semibold text-white">
            Instant Engagement
          </span>
        </motion.div>
      </motion.div>
    </div>
  );
}

function Home() {
  const [blogList, setBlogList] = useState([]);
  const [likeLoading, setLikeLoading] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const navigate = useNavigate();

  const categories = [
    "All",
    "Technology",
    "Lifestyle",
    "Travel",
    "Business",
    "Health",
  ];

  const handleLike = async (id) => {
    if (likeLoading) return;
    setLikeLoading(true);
    try {
      const response = await likeBlog(id);
      if (
        response.message == "like success" ||
        response.message == "unlike success"
      ) {
        setBlogList((prev) =>
          prev.map((blog) =>
            blog._id === id
              ? {
                  ...blog,
                  isLiked: !blog.isLiked,
                  likeCount: blog.isLiked
                    ? blog.likeCount - 1
                    : blog.likeCount + 1,
                }
              : blog
          )
        );
      } else {
        toast(response.message);
      }
    } catch (e) {
      toast(`error :${e}`);
    } finally {
      setLikeLoading(false);
    }
  };

  async function getblog() {
    try {
      const response = await getBlog();
      if (response.message == "success") {
        setBlogList(response.posts);
      }
    } catch (e) {
      toast.error(`error ${e}`);
    }
  }

  useEffect(() => {
    getblog();
  }, []);

  const filteredBlogs =
    activeCategory === "All"
      ? blogList
      : blogList.filter(
          (blog) =>
            (blog.category || "Blog").toLowerCase() ===
            activeCategory.toLowerCase()
        );

  function blogDetial(id) {
    navigate(`/blog/${id}`);
  }

  const heroContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.05 },
    },
  };

  const heroItem = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden">
      {/* SUBTLE ANIMATED BACKGROUND BLOBS */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <motion.div
          animate={{ x: [0, 50, -30, 0], y: [0, -40, 30, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-32 -left-32 w-[450px] h-[450px] rounded-full bg-indigo-600/20 blur-[140px]"
        />
        <motion.div
          animate={{ x: [0, -60, 40, 0], y: [0, 50, -30, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/3 -right-32 w-[450px] h-[450px] rounded-full bg-cyan-500/15 blur-[140px]"
        />
      </div>

      {/* SPLIT HERO SECTION WITH 3D INTERACTIVE PREVIEW CARD */}
      <section className="relative z-10 pt-14 pb-20 lg:pt-20 lg:pb-28 px-6 border-b border-white/10">
        {/* Subtle Radial Grid */}
        <div
          className="absolute inset-0 opacity-[0.035] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
            backgroundSize: "52px 52px",
          }}
        />

        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
          {/* LEFT COLUMN: TYPOGRAPHY & CTAs */}
          <motion.div
            variants={heroContainer}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 text-left"
          >
            <motion.div
              variants={heroItem}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.05] border border-white/15 text-indigo-300 text-xs sm:text-sm font-medium mb-6 backdrop-blur-md"
            >
              <HiSparkles className="text-cyan-400" />
              <span>Next-Gen Publishing & AI Knowledge Hub</span>
            </motion.div>

            <motion.h1
              variants={heroItem}
              className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.08] text-white"
            >
              Discover Stories,{" "}
              <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                Ideas & Future
              </span>{" "}
              Perspectives
            </motion.h1>

            <motion.p
              variants={heroItem}
              className="text-slate-400 max-w-xl mt-6 text-base sm:text-lg leading-relaxed"
            >
              Dive into curated articles on technology, design, and innovation.
              Read, engage, or brainstorm your next viral post with our built-in
              AI assistant.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={heroItem}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <motion.a
                whileHover={{
                  scale: 1.03,
                  boxShadow: "0 0 28px rgba(99, 102, 241, 0.5)",
                }}
                whileTap={{ scale: 0.97 }}
                href="#blogs"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 text-white px-7 py-3.5 rounded-full font-semibold shadow-xl shadow-indigo-600/30 transition-all"
              >
                Explore Articles
                <FiArrowRight />
              </motion.a>

              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to="/create-blog"
                  className="inline-flex items-center gap-2 bg-white/[0.05] hover:bg-white/[0.1] text-white border border-white/15 hover:border-cyan-400/40 px-7 py-3.5 rounded-full font-semibold backdrop-blur-md transition-all"
                >
                  Start Writing
                </Link>
              </motion.div>
            </motion.div>

            {/* Compact Glass Stats Pills */}
            <motion.div
              variants={heroItem}
              className="mt-12 grid grid-cols-3 gap-4 max-w-lg"
            >
              <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md">
                <p className="text-xl sm:text-2xl font-bold text-white">
                  {blogList.length || "50"}+
                </p>
                <p className="text-xs text-slate-400 mt-0.5">Stories</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md">
                <p className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
                  Gemini AI
                </p>
                <p className="text-xs text-slate-400 mt-0.5">Co-Pilot</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md">
                <p className="text-xl sm:text-2xl font-bold text-white">24/7</p>
                <p className="text-xs text-slate-400 mt-0.5">Live Feed</p>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT COLUMN: INTERACTIVE 3D TILT CARD */}
          <div className="lg:col-span-5">
            <Hero3DCard latestBlog={blogList[0]} onRead={blogDetial} />
          </div>
        </div>
      </section>

      {/* CATEGORY FILTER PILLS */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pt-14">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2 text-indigo-400 text-sm font-semibold uppercase tracking-wider">
              <FiTrendingUp />
              <span>Curated Feed</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
              Latest Publications
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "text-white"
                      : "bg-white/[0.04] text-slate-300 border border-white/10 hover:bg-white/[0.08] hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeCategoryPill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 shadow-lg shadow-indigo-500/30 -z-10"
                    />
                  )}
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* BENTO GRID BLOG SECTION */}
      <section
        id="blogs"
        className="relative z-10 max-w-7xl mx-auto px-6 py-12 pb-24"
      >
        {filteredBlogs.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-20 rounded-3xl bg-white/[0.04] backdrop-blur-xl border border-white/10"
          >
            <FiBookOpen className="mx-auto text-4xl text-indigo-400 mb-3" />
            <h3 className="text-xl font-semibold text-white">
              No articles found
            </h3>
            <p className="text-slate-400 text-sm mt-1">
              Try switching to &quot;All&quot; or publish a new story!
            </p>
          </motion.div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7"
          >
            <AnimatePresence mode="popLayout">
              {filteredBlogs.map((blog, index) => {
                const isOnlyOne = filteredBlogs.length === 1;
                const isFeatured = index === 0;
                const glowColor =
                  index % 2 === 0
                    ? "hover:shadow-purple-500/25 hover:border-purple-500/50"
                    : "hover:shadow-cyan-500/25 hover:border-cyan-400/50";

                return (
                  <motion.article
                    layout
                    key={blog._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{
                      duration: 0.4,
                      delay: Math.min(index * 0.08, 0.35),
                    }}
                    whileHover={{ y: -6 }}
                    className={`group relative flex ${
                      isOnlyOne
                        ? "col-span-full flex-col lg:flex-row"
                        : isFeatured
                        ? "flex-col md:col-span-2 lg:col-span-2 lg:row-span-2"
                        : "flex-col col-span-1"
                    } bg-[#0e1429]/90 backdrop-blur-2xl rounded-3xl overflow-hidden border border-white/15 shadow-2xl shadow-black/50 transition-all duration-300 ${glowColor}`}
                  >
                    {/* Image Wrapper */}
                    <div
                      onClick={() => blogDetial(blog._id)}
                      className={`relative overflow-hidden cursor-pointer ${
                        isOnlyOne
                          ? "lg:w-1/2 h-64 lg:h-auto min-h-[280px]"
                          : isFeatured
                          ? "h-64 lg:h-80"
                          : "h-48"
                      }`}
                    >
                      <img
                        src={blog.image}
                        alt={blog.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0e1429] via-transparent to-transparent opacity-60" />

                      {/* Category Badge */}
                      <span className="absolute top-4 left-4 px-3.5 py-1 rounded-full text-xs font-semibold bg-[#060913]/85 backdrop-blur-md text-cyan-300 border border-cyan-400/30">
                        {blog.category || "Technology"}
                      </span>

                      {isFeatured && (
                        <span className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg">
                          ★ Featured Story
                        </span>
                      )}
                    </div>

                    {/* Card Body */}
                    <div
                      className={`flex-1 flex flex-col justify-between ${
                        isOnlyOne ? "p-8 lg:p-10" : "p-6"
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-2 text-xs text-slate-400 mb-3">
                          <FiCalendar className="text-indigo-400" />
                          <span>
                            {new Date(blog.createdAt).toLocaleDateString(
                              "en-US",
                              {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                              }
                            )}
                          </span>
                        </div>

                        <h3
                          onClick={() => blogDetial(blog._id)}
                          className={`font-bold text-white group-hover:text-cyan-300 transition-colors cursor-pointer ${
                            isOnlyOne || isFeatured
                              ? "text-2xl lg:text-3xl line-clamp-2"
                              : "text-lg line-clamp-2"
                          }`}
                        >
                          {blog.title}
                        </h3>

                        <p
                          className={`text-slate-300 text-sm mt-4 leading-relaxed ${
                            isOnlyOne || isFeatured
                              ? "line-clamp-4"
                              : "line-clamp-3"
                          }`}
                        >
                          {blog.description}
                        </p>
                      </div>

                      {/* Card Footer */}
                      <div className="flex items-center justify-between border-t border-white/10 mt-6 pt-4">
                        <motion.button
                          whileTap={{ scale: 0.85 }}
                          onClick={() => handleLike(blog._id)}
                          className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium border transition-all cursor-pointer ${
                            blog.isLiked
                              ? "bg-rose-500/15 border-rose-500/40 text-rose-400"
                              : "bg-white/[0.05] border-white/15 text-slate-300 hover:text-white hover:border-white/30"
                          }`}
                        >
                          <FiHeart
                            className={
                              blog.isLiked ? "fill-rose-500 text-rose-500" : ""
                            }
                          />
                          <span>{blog.likeCount}</span>
                        </motion.button>

                        <button
                          onClick={() => blogDetial(blog._id)}
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold bg-indigo-500/15 text-indigo-300 hover:bg-indigo-500/25 hover:text-cyan-300 border border-indigo-400/25 transition-all cursor-pointer"
                        >
                          Read Full Story
                          <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </section>

      {/* FLOATING AI ASSISTANT BUTTON */}
      <motion.div
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="fixed right-6 bottom-6 z-50"
      >
        <span className="absolute -inset-1 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 opacity-60 blur-md animate-pulse" />
        <Link
          to="/chatbot"
          title="Ask Gemini AI"
          className="relative group flex items-center gap-2.5 bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 p-3.5 rounded-full shadow-2xl shadow-indigo-500/50 hover:scale-105 transition-transform duration-300"
        >
          <RiGeminiFill className="text-white text-2xl" />
          <span className="hidden sm:inline-block pr-2 text-sm font-semibold text-white">
            Ask AI
          </span>
        </Link>
      </motion.div>
    </div>
  );
}

export default Home;