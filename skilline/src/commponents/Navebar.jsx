import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navebar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-end gap-6 lg:gap-10 py-6 px-6 md:px-10 lg:px-24 bg-[#FFF3E4]">
      {/* Logo */}

      <a href="#hero" className="flex items-center gap-2 mr-auto flex-shrink-0">
        <div className="absolute h-10 w-10 rotate-45 bg-[#65DAFF] z-1 rounded"></div>
        <span className="font-bold text-2xl text-[#113C49] whitespace-nowrap z-4 p-1">
          Skilline
        </span>
      </a>

      {/* Desktop links */}
      <div className="hidden lg:flex items-center gap-8 xl:gap-12">
        <a
          href="#hero"
          className="text-sm font-medium tracking-wider text-[#404055] hover:text-[#F48C06] transition whitespace-nowrap"
        >
          Home
        </a>
        <a
          href="#features"
          className="text-sm font-medium tracking-wider text-[#404055] hover:text-[#F48C06] transition whitespace-nowrap"
        >
          Careers
        </a>
        <a
          href="#blogs"
          className="text-sm font-medium tracking-wider text-[#404055] hover:text-[#F48C06] transition whitespace-nowrap"
        >
          Blog
        </a>
        <a
          href="#about"
          className="text-sm font-medium tracking-wider text-[#404055] hover:text-[#F48C06] transition whitespace-nowrap"
        >
          About Us
        </a>
      </div>

      {/* Desktop right side buttons */}
      <div className="hidden lg:flex items-center gap-5 flex-shrink-0">
        <a
          href="#login"
          className="text-sm font-medium text-[#1E1B4B] px-7 py-2.5 rounded-full bg-white hover:text-[#F48C06] transition whitespace-nowrap"
        >
          Login
        </a>
        <a
          href="#signup"
          className="inline-flex items-center justify-center px-7 py-2.5 rounded-full bg-[#F48C06] text-white text-sm font-semibold hover:bg-[#EA580C] transition whitespace-nowrap"
        >
          Sign Up
        </a>
      </div>

      {/* Mobile/Tablet hamburger */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden text-[#1E1B4B] flex-shrink-0"
        aria-label="Toggle menu"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile/Tablet dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-[#FDF3E7] shadow-md lg:hidden flex flex-col items-start px-6 py-6 gap-5 z-50">
          <a
            href="#hero"
            className="text-sm font-medium text-[#2F327D]"
            onClick={closeMenu}
          >
            Home
          </a>
          <a
            href="#about"
            className="text-sm font-medium text-[#2F327D]"
            onClick={closeMenu}
          >
            Careers
          </a>
          <a
            href="#blogs"
            className="text-sm font-medium text-[#2F327D]"
            onClick={closeMenu}
          >
            Blog
          </a>
          <a
            href="#about"
            className="text-sm font-medium text-[#2F327D]"
            onClick={closeMenu}
          >
            About Us
          </a>
          <a
            href="#login"
            className="text-sm inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-white font-medium text-[#1E1B4B] w-full"
            onClick={closeMenu}
          >
            Login
          </a>
          <a
            href="#signup"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#F97316] text-white text-sm font-semibold hover:bg-[#EA580C] transition w-full"
            onClick={closeMenu}
          >
            Sign Up
          </a>
        </div>
      )}
    </nav>
  );
}
