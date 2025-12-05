import React from "react";
import Link from "next/link";

const Navbar = () => {
  return (
    <header className="w-full max-w-7xl mx-auto flex items-center justify-between py-7 px-4 md:px-10 border-b border-white/5 backdrop-blur-xl fixed top-0 left-0 right-0 z-50">
      <Link href="/">
        <span className="text-3xl md:text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 via-blue-400 to-indigo-400">
          <span className="sr-only">Logo: </span>InsightIQ AI
        </span>
      </Link>
      <nav className="flex items-center gap-7 text-sm font-medium">
        <Link href="/" className="hover:text-cyan-300 text-lg transition">
          Home
        </Link>
        <Link href="/agent" className="hover:text-cyan-300 text-lg transition">
          Agent
        </Link>
        <Link href="/about" className="hover:text-cyan-300 text-lg transition">
          About Us
        </Link>
        <Link href="/contact" className="hover:text-cyan-300 text-lg transition">
          Contact
        </Link>
      </nav>
      <Link
        href="/login"
        className="inline-block px-5 py-2 border border-white/20 rounded-xl text-sm font-semibold hover:bg-white/10 transition-all shadow-md backdrop-blur-lg"
      >
        Login
      </Link>
    </header>
  );
};

export default Navbar;
