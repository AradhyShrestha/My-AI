import React from "react";
import Link from "next/link";
import Image from "next/image";

const Navbar = () => {
  return (
    <header className="w-full max-w-7xl mx-auto flex items-center justify-between py-7 px-4 md:px-10 border-b border-white/5 backdrop-blur-xl fixed top-0 left-0 right-0 z-50">
      <Link href="/" className="flex items-center space-x-3 group">
        <Image
          src="/nav_logo.svg"
          alt="Insight IQ Logo"
          width={44}
          height={44}
          className="transition-transform duration-200 group-hover:scale-105"
          priority
        />
        <span className="text-3xl font-bold bg-gradient-to-r from-[#5ce1e6] via-[#4d86ff] to-[#4d86ff] bg-clip-text text-transparent select-none">
          Insight IQ
        </span>
      </Link>
      <Link
        href="/contact"
        className="inline-block px-5 py-2 border border-white/20 rounded-xl text-sm font-semibold hover:bg-white/10 transition-all shadow-md backdrop-blur-lg"
      >
        <Image src="/contact.svg" alt="conatct" width={30} height={20}></Image>
      </Link>
    </header>
  );
};

export default Navbar;
