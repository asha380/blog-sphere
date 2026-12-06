import React, { useState, useRef, useEffect } from "react";
import { chatbot } from "../homeService/homeService";
import { RiGeminiFill } from "react-icons/ri";
import { HiSparkles } from "react-icons/hi2";
import { FiSend, FiUser, FiTrash2 } from "react-icons/fi";
import MarkdownRenderer from "../component/MarkdownRenderer";

function Chatbot() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function chat() {
    if (!input.trim() || loading) return;

    const userMessage = input.trim();

    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);

    setInput("");
    setLoading(true);

    try {
      const response = await chatbot(userMessage);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: response.response.content,
        },
      ]);
    } catch (error) {
      console.log("Error:", error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Something went wrong. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-[calc(100vh-5rem)] flex flex-col">
      {/* Top Sub-Header */}
      <header className="border-b border-white/10 bg-[#0d1326]/70 backdrop-blur-xl px-5 md:px-10 py-4">
        <div className="max-w-4xl mx-auto flex items-center gap-3.5">
          <div className="bg-gradient-to-tr from-indigo-600 via-purple-600 to-cyan-500 p-2.5 rounded-2xl shadow-lg shadow-indigo-500/30">
            <RiGeminiFill className="text-2xl text-white" />
          </div>

          <div>
            <h1 className="font-bold text-lg text-white flex items-center gap-2">
              BlogSphere AI
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-400/30">
                Gemini Powered
              </span>
            </h1>
            <p className="text-xs text-slate-400">
              Brainstorm blog ideas, debug code, or ask any question
            </p>
          </div>

          <div className="ml-auto flex items-center gap-3">
            {messages.length > 0 && (
              <button
                onClick={() => setMessages([])}
                title="Clear Chat"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-white/[0.04] hover:bg-rose-500/15 text-slate-400 hover:text-rose-300 border border-white/10 transition cursor-pointer"
              >
                <FiTrash2 />
                Clear
              </button>
            )}

            <div className="flex items-center gap-2 text-xs font-medium text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-3 py-1.5 rounded-full">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Online
            </div>
          </div>
        </div>
      </header>

      {/* Chat Messages Area */}
      <main className="flex-1 overflow-y-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-6">
          {messages.length === 0 && (
            <div className="min-h-[55vh] flex flex-col justify-center items-center text-center px-2">
              <div className="relative mb-6">
                <div className="absolute inset-0 rounded-3xl bg-indigo-500/30 blur-xl" />
                <div className="relative bg-gradient-to-tr from-indigo-600 via-purple-600 to-cyan-500 p-5 rounded-3xl shadow-2xl">
                  <RiGeminiFill className="text-5xl text-white" />
                </div>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/[0.05] border border-white/10 text-xs text-cyan-300 mb-3">
                <HiSparkles />
                <span>Your Creative & Technical Co-Pilot</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">
                How can I help you today?
              </h2>

              <p className="text-slate-400 max-w-md text-sm sm:text-base leading-relaxed">
                Ask me to outline a blog post, explain complex concepts, or help debug your code.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-8 w-full max-w-xl">
                {[
                  "Suggest 5 trending tech blog topics",
                  "Explain Node.js event loop simply",
                  "Write an intro for a React tutorial",
                  "How does async/await work in JS?",
                ].map((item, index) => (
                  <button
                    key={index}
                    onClick={() => setInput(item)}
                    className="group border border-white/10 bg-[#0d1326]/80 hover:bg-indigo-600/15 hover:border-indigo-500/40 p-4 rounded-2xl text-sm text-slate-300 hover:text-white text-left transition-all cursor-pointer"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex gap-3.5 ${
                msg.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              {msg.role === "assistant" && (
                <div className="w-9 h-9 shrink-0 rounded-full bg-gradient-to-tr from-indigo-600 via-purple-600 to-cyan-500 flex items-center justify-center shadow-md shadow-indigo-500/25">
                  <RiGeminiFill className="text-lg text-white" />
                </div>
              )}

              <div
                className={`max-w-[85%] md:max-w-[75%] px-5 py-3.5 rounded-2xl text-sm leading-7 whitespace-pre-wrap break-words shadow-lg ${
                  msg.role === "user"
                    ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-br-sm shadow-indigo-500/20"
                    : "bg-[#0d1326]/90 backdrop-blur-xl text-slate-200 rounded-bl-sm border border-white/10"
                }`}
              >
                <MarkdownRenderer content={msg.content} />
              </div>

              {msg.role === "user" && (
                <div className="w-9 h-9 shrink-0 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-slate-200">
                  <FiUser className="text-base" />
                </div>
              )}
            </div>
          ))}

          {/* Loading Indicator */}
          {loading && (
            <div className="flex items-center gap-3.5">
              <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-indigo-600 to-cyan-500 flex items-center justify-center">
                <RiGeminiFill className="text-lg text-white" />
              </div>

              <div className="bg-[#0d1326]/90 border border-white/10 px-5 py-4 rounded-2xl flex gap-1.5">
                <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" />
                <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce [animation-delay:150ms]" />
                <span className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce [animation-delay:300ms]" />
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>
      </main>

      {/* Input Area */}
      <footer className="sticky bottom-0 bg-[#060913]/85 backdrop-blur-xl border-t border-white/10 px-4 py-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 bg-[#0d1326] border border-white/15 focus-within:border-indigo-500 rounded-2xl px-4 py-2 shadow-xl transition">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") chat();
              }}
              placeholder="Ask anything..."
              className="flex-1 bg-transparent outline-none text-white placeholder-slate-500 py-2.5 text-sm min-w-0"
            />

            <button
              onClick={chat}
              disabled={!input.trim() || loading}
              className="bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 hover:opacity-95 disabled:opacity-40 disabled:cursor-not-allowed p-3 rounded-xl text-white shadow-lg shadow-indigo-500/25 transition cursor-pointer"
            >
              <FiSend className="text-base" />
            </button>
          </div>

          <p className="text-center text-[11px] text-slate-500 mt-2.5">
            AI can make mistakes. Verify important information.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default Chatbot;