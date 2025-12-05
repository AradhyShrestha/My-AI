"use client";

import { useState } from "react";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = {
      name: e.target.name.value,
      email: e.target.email.value,
      subject: e.target.subject.value,
      message: e.target.message.value,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        alert("Message sent successfully!");
        e.target.reset();
      } else {
        alert("Error sending message.");
      }
    } catch (error) {
      alert("Server error. Try again later.");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#05070E] via-[#070B14] to-[#05070E] flex flex-col items-center p-8 pt-28 text-white font-[Inter]">

      {/* HEADER */}
      <header className="text-center mb-10">
        <h1 className="text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-[#5ce1e6] to-[#4d86ff] drop-shadow-[0_0_20px_rgba(92,225,230,0.6)]">
          Contact Us
        </h1>
        <p className="text-gray-300 text-lg mt-4 max-w-2xl">
          Have questions or ideas? Message us — we’ll reply ASAP 🚀
        </p>
      </header>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-xl bg-white/10 rounded-3xl p-8 space-y-6 border border-cyan-400/20 backdrop-blur-md shadow-[0_0_40px_-12px_rgba(0,255,255,0.35)]"
      >
        <div>
          <label className="block text-sm font-semibold mb-2 text-[#5ce1e6]">Name</label>
          <input
            id="name"
            type="text"
            required
            placeholder="Enter your name"
            className="w-full px-4 py-3 rounded-xl bg-black/40 border border-cyan-400/20 text-white placeholder-gray-400 outline-none focus:border-[#5ce1e6] transition"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2 text-[#5ce1e6]">Email</label>
          <input
            id="email"
            type="email"
            required
            placeholder="you@example.com"
            className="w-full px-4 py-3 rounded-xl bg-black/40 border border-cyan-400/20 text-white placeholder-gray-400 outline-none focus:border-[#5ce1e6] transition"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2 text-[#5ce1e6]">Subject</label>
          <input
            id="subject"
            type="text"
            required
            placeholder="Enter subject"
            className="w-full px-4 py-3 rounded-xl bg-black/40 border border-cyan-400/20 text-white placeholder-gray-400 outline-none focus:border-[#5ce1e6] transition"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2 text-[#5ce1e6]">Message</label>
          <textarea
            id="message"
            required
            rows={5}
            placeholder="Write your message..."
            className="w-full px-4 py-3 rounded-xl bg-black/40 border border-cyan-400/20 text-white placeholder-gray-400 outline-none focus:border-[#5ce1e6] transition"
          ></textarea>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 text-lg font-bold rounded-xl bg-gradient-to-r from-[#5ce1e6] to-[#4d86ff] text-black shadow-xl hover:opacity-90 active:scale-95 transition disabled:opacity-40"
        >
          {loading ? "Sending..." : "Send Message"}
        </button>
      </form>

      {/* FOOTER */}
      <footer className="mt-10 text-gray-500 text-xs tracking-wider">
        © {new Date().getFullYear()} InsightIQ AI — Made with 💙 by Aradhy
      </footer>
    </div>
  );
}
