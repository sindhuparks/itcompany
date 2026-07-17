import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-lg z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <h1 className="text-3xl font-bold text-blue-700 cursor-pointer">
          Vetri Technology Solutions
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 font-medium">
          <a href="#hero" className="hover:text-blue-700 transition">
            Home
          </a>

          <a href="#services" className="hover:text-blue-700 transition">
            Services
          </a>

          <a href="#about" className="hover:text-blue-700 transition">
            About
          </a>

          <a href="#faq" className="hover:text-blue-700 transition">
            FAQ
          </a>

          <a href="#contact" className="hover:text-blue-700 transition">
            Contact
          </a>
        </div>

        {/* Button */}
        <div className="hidden md:block">
          <button className="bg-blue-700 text-white px-5 py-2 rounded-lg hover:bg-blue-800 transition">
            Get Started
          </button>
        </div>

        {/* Mobile Button */}
        <button
          className="md:hidden text-blue-700"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-lg">
          <a
            href="#hero"
            className="block px-6 py-3 hover:bg-blue-50"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </a>

          <a
            href="#services"
            className="block px-6 py-3 hover:bg-blue-50"
            onClick={() => setMenuOpen(false)}
          >
            Services
          </a>

          <a
            href="#about"
            className="block px-6 py-3 hover:bg-blue-50"
            onClick={() => setMenuOpen(false)}
          >
            About
          </a>

          <a
            href="#faq"
            className="block px-6 py-3 hover:bg-blue-50"
            onClick={() => setMenuOpen(false)}
          >
            FAQ
          </a>

          <a
            href="#contact"
            className="block px-6 py-3 hover:bg-blue-50"
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </a>

          <div className="p-4">
            <button className="w-full bg-blue-700 text-white py-3 rounded-lg hover:bg-blue-800">
              Get Started
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;