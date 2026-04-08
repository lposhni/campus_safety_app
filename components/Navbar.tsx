export default function Navbar() {
  return (
    <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 md:px-10">
      <a href="#top" className="flex items-center gap-2">
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-yellow-400 text-sm font-bold text-[#0B1B3F]">
          W
        </div>
        <span className="text-xl font-bold tracking-wide">WalkingBuddy</span>
      </a>

      <div className="hidden items-center gap-8 md:flex">
        <a href="#features" className="text-sm text-gray-300 hover:text-white">
          Features
        </a>
        <a
          href="#testimonials"
          className="text-sm text-gray-300 hover:text-white"
        >
          Testimonials
        </a>
        <a
          href="#waitlist"
          className="rounded-full bg-yellow-400 px-5 py-2 text-sm font-semibold text-[#0B1B3F] transition hover:bg-yellow-300"
        >
          Get Early Access
        </a>
      </div>
    </nav>
  );
}