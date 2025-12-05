export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-tr from-[#05070E] via-[#14233c] to-[#05070E] py-20 px-4 font-[Inter] text-white">
      <div className="max-w-2xl w-full bg-black/40 rounded-2xl shadow-xl p-8 border border-cyan-400/20 backdrop-blur-lg">
        <h1 className="text-4xl font-extrabold mb-4 bg-gradient-to-r from-[#5ce1e6] via-[#4d86ff] to-[#5ce1e6] bg-clip-text text-transparent">
          👋 About Me
        </h1>
        <p className="text-lg mb-6 text-gray-300">
          Hi, I&apos;m <span className="text-cyan-300 font-semibold">[Aradhy Shrestha]</span> – a passionate developer, technology enthusiast, and lifelong learner.
          This website is a blend of my interests and skills, offering a glimpse into my work and personal journey.
        </p>
        <h2 className="text-2xl font-bold mb-2 text-cyan-300">🌱 My Journey</h2>
        <p className="mb-6 text-gray-300">
          With experience in full-stack development, AI, and UI/UX design, my goal is to craft meaningful digital experiences. I love exploring cutting-edge tools, building useful applications, and solving problems with creativity.
        </p>
        <h2 className="text-2xl font-bold mb-2 text-cyan-300">🚀 Skills</h2>
        <ul className="list-disc pl-5 mb-6 text-gray-300 space-y-1">
          <li>React &amp; Next.js</li>
          <li>Node.js, Express</li>
          <li>Python &amp; AI/ML</li>
          <li>UI/UX Design</li>
          <li>APIs &amp; Automation</li>
        </ul>
        <h2 className="text-2xl font-bold mb-2 text-cyan-300">🤝 Let&apos;s Connect</h2>
        <p className="mb-6 text-gray-300">
          I&apos;m always open to exciting collaborations and new challenges. If you&apos;d like to work together or just chat, feel free to{" "}
          <a
            href="/contact"
            className="text-[#5ce1e6] font-semibold hover:underline"
          >
            contact me
          </a>
          !
        </p>
        <footer className="pt-6 mt-8 text-sm text-gray-400 border-t border-cyan-400/10 text-center">
          © {new Date().getFullYear()} [Aradhy Shrestha] &bull; Crafted with 💙
        </footer>
      </div>
    </div>
  );
}
