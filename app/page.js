"use client";
import Link from "next/link";
import Image from "next/image";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#05070E] via-[#0b0f1c] to-[#08101f] font-[Inter] text-white">
      {/* HERO */}
      <section className="flex flex-col md:flex-row items-center justify-between gap-16 max-w-7xl mx-auto pt-28 pb-20 px-6">
        {/* Left Text */}
        <div className="max-w-xl text-center md:text-left space-y-6 animate-fadeInUp">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight leading-tight bg-clip-text text-transparent bg-gradient-to-r from-[#5ce1e6] to-[#4d86ff] drop-shadow-[0_0_18px_rgba(92,225,230,0.7)]">
            Empower Your World with{" "}
            <span className="text-gradient-to-r from-cyan-300 to-blue-500">
              Next-Gen AI
            </span>
          </h1>

          <p className="text-gray-300 text-lg leading-relaxed">
            InsightIQ delivers real-time answers, boosts productivity, automates
            tasks and transforms the way you work, learn & create.
          </p>

          <Link
            href="/agent"
            className="inline-block px-10 py-4 bg-gradient-to-r from-[#5ce1e6] to-[#4d86ff] rounded-2xl text-lg font-bold text-black shadow-[0_0_20px_rgba(92,225,230,0.5)] hover:shadow-[0_0_30px_rgba(92,225,230,0.8)] transition-all"
          >
            Try InsightIQ Free
          </Link>
        </div>

        {/* AI Illustration */}
        <div className="relative max-w-xl w-full flex justify-center group animate-fadeIn">
          <div className="absolute inset-0 blur-3xl bg-cyan-400/20 rounded-full group-hover:bg-blue-500/30 transition duration-500"></div>
          <Image
            src="/ai-hero-illustration.jpg"
            width={800}
            height={800}
            alt="AI Illustration"
            className="rounded-3xl shadow-2xl border border-cyan-300/10 relative z-10"
            priority
          />
        </div>
      </section>

      {/* BRAND BANNER */}
      <section className="w-full bg-gradient-to-r from-cyan-900/20 to-blue-900/20 py-8 border-y border-cyan-400/10 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto flex justify-center gap-30 items-center flex-wrap opacity-80 grayscale hover:grayscale-0 transition duration-300">
          <Image width={80} height={30} src="/openai.svg" alt="OpenAI" />
          <Image width={80} height={30} src="/google.svg" alt="Google" />
          <Image width={80} height={30} src="/ollama.svg" alt="Ollama" />
          <Image width={80} height={30} src="/aws.svg" alt="AWS" />
          <Image width={80} height={30} src="/azure.svg" alt="Azure" />
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="max-w-7xl mx-auto py-24 px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-[#5ce1e6] to-[#4d86ff] drop-shadow-lg">
            Unlock Limitless Productivity with AI
          </h2>
          <p className="text-gray-400 mt-4 text-lg">
            One assistant for everything — code, chat, create, research, build.
          </p>
        </div>

        <div className="grid gap-10 grid-cols-1 md:grid-cols-3">
          {[
            {
              title: "Conversational AI",
              desc: "Chat naturally & get real-time solutions.",
            },
            {
              title: "Smart Automation",
              desc: "Remove repetitive work & increase efficiency.",
            },
            {
              title: "Real-Time Knowledge",
              desc: "Stay ahead with instantly updated info.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white/5 rounded-2xl p-8 border border-cyan-400/10 shadow-xl hover:shadow-cyan-400/20 transition-all duration-300 hover:-translate-y-2"
            >
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p className="text-gray-300">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
      {/* HEADER */}
      <section className="pt-15 pb-12 text-center max-w-3xl mx-auto px-6">
        <h1 className="text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-[#5ce1e6] to-[#4d86ff] drop-shadow-[0_0_18px_rgba(92,225,230,0.7)]">
          Choose the Plan That Fits You
        </h1>
        <p className="text-gray-300 mt-4 text-lg">
          Start free — upgrade anytime as your needs grow.
        </p>
      </section>

      {/* PRICING CARDS */}
      <section className="max-w-6xl mx-auto flex flex-col md:flex-row gap-10 px-6 pb-20">
        {/* FREE PLAN */}
        <div className="flex-1 bg-white/5 rounded-3xl border border-cyan-300/20 p-10 shadow-xl hover:shadow-cyan-400/20 transition-all duration-300">
          <h3 className="text-2xl font-bold text-cyan-300">Free Plan</h3>
          <p className="text-gray-400 mt-2">Perfect for getting started</p>
          <div className="text-5xl font-extrabold mt-6 mb-6">
            $0 <span className="text-lg font-medium text-gray-400">/month</span>
          </div>

          <ul className="space-y-3 text-gray-200 mb-8 text-[15px] leading-relaxed">
            <li>✔ 100 messages per month</li>
            <li>✔ AI chat & search</li>
            <li>✔ Basic support</li>
            <li>✖ Team access</li>
            <li>✖ Priority responses</li>
          </ul>

          <Link
            href="/signup"
            className="block w-full py-3 text-center rounded-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 text-black hover:opacity-90 transition shadow-lg"
          >
            Start Free
          </Link>
        </div>

        {/* PRO PLAN */}
        <div className="flex-1 bg-gradient-to-br from-cyan-400/20 via-blue-400/20 to-indigo-400/10 rounded-3xl border border-blue-300/20 p-10 shadow-[0_0_50px_-10px_rgba(92,225,230,0.5)] transform md:-translate-y-4 hover:-translate-y-5 hover:shadow-cyan-400/25 transition-all duration-300">
          <div className="bg-cyan-500/20 px-4 py-1 rounded-full inline-block mb-4 text-cyan-300 font-bold text-sm tracking-wider">
            MOST POPULAR
          </div>

          <h3 className="text-2xl font-bold text-blue-300">Pro Plan</h3>
          <p className="text-gray-300 mt-2">Best for developers & creators</p>

          <div className="text-5xl font-extrabold mt-6 mb-6">
            $19{" "}
            <span className="text-lg font-medium text-gray-400">/month</span>
          </div>

          <ul className="space-y-3 text-gray-100 mb-8 text-[15px]">
            <li>✔ Unlimited messages & generations</li>
            <li>✔ Advanced AI features</li>
            <li>✔ Priority support</li>
            <li>✔ Team collaboration tools</li>
            <li>✔ Faster response time</li>
          </ul>

          <Link
            href="/signup"
            className="block w-full py-3 rounded-xl text-center font-bold bg-gradient-to-r from-blue-500 to-cyan-400 text-black hover:opacity-90 transition shadow-lg"
          >
            Upgrade to Pro
          </Link>
        </div>

        {/* ENTERPRISE PLAN */}
        <div className="flex-1 bg-white/5 rounded-3xl border border-cyan-300/15 p-10 shadow-lg hover:shadow-indigo-400/10 transition-all duration-300">
          <h3 className="text-2xl font-bold text-indigo-300">Enterprise</h3>
          <p className="text-gray-300 mt-2">Custom solutions for large teams</p>
          <div className="text-5xl font-extrabold mt-6 mb-6">
            Custom{" "}
            <span className="text-lg font-medium text-gray-400">pricing</span>
          </div>

          <ul className="space-y-3 text-gray-200 mb-8 text-[15px]">
            <li>✔ Unlimited everything</li>
            <li>✔ On-prem & private cloud support</li>
            <li>✔ SLA & dedicated engineers</li>
            <li>✔ Admin & security tools</li>
            <li>✔ Custom integrations</li>
          </ul>

          <Link
            href="/contact"
            className="block w-full py-3 rounded-xl text-center font-bold bg-gradient-to-r from-indigo-400 to-cyan-500 text-black hover:opacity-90 transition shadow-lg"
          >
            Contact Us
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 w-full py-8 text-center text-gray-400 text-sm bg-black/40 mt-10">
        <div className="max-w-7xl mx-auto">
          <p className="tracking-wide">
            © {new Date().getFullYear()} InsightIQ AI · Built for the future.
          </p>
        </div>
      </footer>
    </div>
  );
}
