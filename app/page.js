"use client";
import { useState } from "react";
import matter from "gray-matter";
import rehypeDocument from "rehype-document";
import rehypeFormat from "rehype-format";
import rehypeStringify from "rehype-stringify";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";
import rehypePrettyCode from "rehype-pretty-code";
import { transformerCopyButton } from "@rehype-pretty/transformers";
import SplashCursor from "@/components/SplashCursor";
import TextType from '@/components/ui/TextType';

export default function MultiPurposeAI() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { from: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: input }),
      });

      const data = await res.json();
      const reply = data.reply ?? "⚠ No response";

      const processedContent = await unified()
        .use(remarkParse)
        .use(remarkRehype)
        .use(rehypeDocument, { title: "👋🌍" })
        .use(rehypeFormat)
        .use(rehypeStringify)
        .use(rehypePrettyCode, {
          transformers: [
            transformerCopyButton({
              visibility: "always",
              feedbackDuration: 3_000,
            }),
          ],
        })

        .process(reply);

      const htmlContent = processedContent.toString();
      console.log(htmlContent);
      console.log(processedContent);

      setMessages((prev) => [...prev, { from: "ai", text: htmlContent }]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [...prev, { from: "ai", text: "⚠ Server Error" }]);
    }
    setLoading(false);
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#05070E] via-[#070B14] to-[#05070E] text-white flex flex-col items-center p-6 font-[Inter]">
      <SplashCursor />
      {/* Chat Messages */}
      {messages.length > 0 ? (
        <div className="flex-1 overflow-y-auto space-y-4 pr-1 w-full pt-20 md:p-20 custom-scrollbar mb-20">
          {messages.map((msg, i) => {
            {
              if (typeof msg.text !== "string") {
                msg.text = JSON.stringify(msg.text, null, 2);
              }
            }
            return (
              <div
                key={i}
                className={`flex ${
                  msg.from === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  dangerouslySetInnerHTML={{ __html: msg.text }}
                  className={`max-w-[75%] p-4 rounded-2xl text-sm leading-relaxed shadow-lg ${
                    msg.from === "user"
                      ? "bg-gradient-to-r from-blue-600 to-cyan-400 text-white rounded-br-md prose dark:prose-invert prose-lg max-w-none prose-headings:text-gray-900 dark:prose-headings:text-gray-100 prose-a:text-primary dark:prose-a:text-primary prose-strong:text-gray-900 dark:prose-strong:text-gray-100 prose-p:text-gray-700 dark:prose-p:text-gray-300"
                      : "bg-black/40 text-gray-100 border border-cyan-400/20 backdrop-blur-md rounded-bl-md prose dark:prose-invert prose-lg max-w-none prose-headings:text-gray-900 dark:prose-headings:text-gray-100 prose-a:text-primary dark:prose-a:text-primary prose-strong:text-gray-900 dark:prose-strong:text-gray-100 prose-p:text-gray-700 dark:prose-p:text-gray-300"
                  }`}
                ></div>
              </div>
            );
          })}
          {loading && (
            <div className="flex justify-start">
              <div className="max-w-[75%] p-4 rounded-2xl bg-black/40 text-gray-300 border border-cyan-400/10 animate-pulse">
                Thinking...
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center text-gray-400 text-5xl tracking-wide">
          <TextType text={["Welcome to Insight IQ", "What to Solve Today"]} typingSpeed={50} loop={true} cursorCharacter={"_"} />
        </div>
      )}
      {/* INPUT BAR */}``
      <form
        onSubmit={handleSubmit}
        className="fixed bottom-4 left-1/2 md:w-[75%] -translate-x-1/2 w-[92%] flex gap-3 items-center bg-gray-700/10 rounded-2xl p-3 border border-cyan-400/20 backdrop-blur-lg shadow-[0_0_25px_rgba(0,255,255,0.25)]"
      >
        <input
          placeholder="Ask anything... e.g., Build portfolio, Create diet plan, JEE notes"
          className="flex-1 px-5 py-3 rounded-xl bg-transparent text-sm outline-none placeholder-gray-400 text-white"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          className="px-7 py-3 bg-gradient-to-r from-[#5ce1e6] to-[#4d86ff] text-black font-bold text-sm rounded-xl shadow-md hover:opacity-90 transition disabled:opacity-30"
          disabled={!input.trim()}
        >
          Send
        </button>
      </form>
      <footer className="mt-10 text-gray-500 text-xs tracking-wide pb-4">
        Powered by <span className="text-[#5ce1e6] font-semibold">React</span> +
        AI • Connect OpenAI | Gemini | Ollama
      </footer>
    </div>
  );
}
