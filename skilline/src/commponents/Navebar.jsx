import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Navebar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-end gap-10 py-6 px-10 md:px-16 lg:px-25 bg-[#FFF3E4]">
      {/* Logo */}
      <Link to="/" className="flex items-center gap-2 mr-auto">
        <span className="font-bold text-lg text-[#113C49]">Skilline</span>
      </Link>

      {/* Desktop links */}
      <div className="hidden md:flex items-center gap-18">
        <Link
          to="/"
          className="text-sm font-medium tracking-wider text-[#404055] hover:text-[#F48C06] transition"
        >
          Home
        </Link>
        <Link
          to="/careers"
          className="text-sm font-medium tracking-wider text-[#404055] hover:text-[#F48C06] transition"
        >
          Careers
        </Link>
        <Link
          to="/blog"
          className="text-sm font-medium tracking-wider text-[#404055] hover:text-[#F48C06] transition"
        >
          Blog
        </Link>
        <Link
          to="/about"
          className="text-sm font-medium tracking-wider text-[#404055] hover:text-[#F48C06] transition"
        >
          About Us
        </Link>
      </div>

      {/* Desktop right side buttons */}
      <div className="hidden md:flex items-center gap-5">
        <Link
          to="/login"
          className="text-sm font-medium text-[#1E1B4B] px-7 py-2.5 rounded-full bg-white hover:text-[#F48C06] transition"
        >
          Login
        </Link>
        <Link
          to="/signup"
          className="inline-flex items-center justify-center px-7 py-2.5 rounded-full bg-[#F48C06] text-white text-sm font-semibold hover:bg-[#EA580C] transition"
        >
          Sign Up
        </Link>
      </div>

      {/* Mobile hamburger */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden text-[#1E1B4B]"
        aria-label="Toggle menu"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-[#FDF3E7] shadow-md md:hidden flex flex-col items-start px-6 py-6 gap-5 z-50">
          <Link
            to="/"
            className="text-sm font-medium text-[#1E1B4B]"
            onClick={() => setIsOpen(false)}
          >
            Home
          </Link>
          <Link
            to="/careers"
            className="text-sm font-medium text-gray-600"
            onClick={() => setIsOpen(false)}
          >
            Careers
          </Link>
          <Link
            to="/blog"
            className="text-sm font-medium text-gray-600"
            onClick={() => setIsOpen(false)}
          >
            Blog
          </Link>
          <Link
            to="/about"
            className="text-sm font-medium text-gray-600"
            onClick={() => setIsOpen(false)}
          >
            About Us
          </Link>
          <Link
            to="/login"
            className="text-sm inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-white font-medium text-[#1E1B4B]  w-full"
            onClick={() => setIsOpen(false)}
          >
            Login
          </Link>
          <Link
            to="/signup"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#F97316] text-white text-sm font-semibold hover:bg-[#EA580C] transition w-full"
            onClick={() => setIsOpen(false)}
          >
            Sign Up
          </Link>
        </div>
      )}
    </nav>
  );
}
