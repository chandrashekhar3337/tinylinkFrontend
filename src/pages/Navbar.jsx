export default function Navbar() {
  return (
    <nav className="w-full py-4 px-8 bg-white/40 backdrop-blur-xl shadow-lg border-b border-white/30 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex items-center justify-between">

        {/* LEFT - Brand */}
        <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-wide">
          TinyLink<span className="text-blue-600">.</span>
        </h1>

        {/* RIGHT - Menu */}
        <div className="flex items-center gap-6 text-lg font-semibold">

          <a href="/" className="hover:text-blue-600 transition">Home</a>

          <a
            href="https://github.com"
            target="_blank"
            className="hover:text-blue-600 transition"
          >
            GitHub ⭐
          </a>

          <a
            href="/"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition"
          >
            Dashboard
          </a>
        </div>
      </div>
    </nav>
  );
}
