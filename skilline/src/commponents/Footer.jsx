import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    // wire up your subscribe logic here
    console.log("Subscribing:", email);
    setEmail("");
  };

  return (
    <footer className="bg-[#252641] text-white px-6 md:px-16 lg:px-20 pt-20 pb-10">
      <div className="max-w-3xl mx-auto text-center">
        {/* Logo */}
        <div className="flex items-center justify-center gap-4 mb-2">
          {/* <div className=" fixed w-12 h-12 border-2    border-blue-300">
            Skilline
          </div> */}
          <a href="#hero">
            <span className="font-medium text-3xl tracking-wider z-4 p-1  ">
              <div className="absolute   h-12 w-12 rotate-45 border-2 border-[#65DAFF]  z-1 rounded "></div>
              Skilline
            </span>
          </a>
          <hr className="h-10 w-0.5 bg-[#434461]" />
          <p className="text-lg text-start font-medium  w-35  tracking-wider">
            Virtual Class for Zoom
          </p>
        </div>
        <div className="items-center justify-center">
          <h2 className="text-center text-xl font-medium tracking-widest text-gray-300 mt-20">
            Subscribe to get our Newsletter
          </h2>
        </div>

        {/* Newsletter subscribe */}
        <form
          onSubmit={handleSubscribe}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto mb-2 mt-5"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your Email"
            className="w-70 bg-transparent border border-gray-600 rounded-full px-5 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-gray-400"
          />
          <button
            type="submit"
            className=" sm:w-auto whitespace-nowrap tracking-wider bg-[#393FCF] hover:bg-[#4338CA] transition text-white text-lg font-medium px-7 py-3 rounded-full"
          >
            Subscribe
          </button>
        </form>

        {/* Bottom links */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-lg text-gray-300 mt-20 font-normal">
          <a href="#about" className="hover:text-white transition">
            Careers
          </a>
          <hr className="h-6 w-0.5 bg-[#434461] " />
          <a href="#about" className="hover:text-white transition">
            Privacy Policy
          </a>
          <hr className="h-6 w-0.5 bg-[#434461] " />
          <a href="#about" className="hover:text-white transition">
            Terms & Conditions
          </a>
        </div>

        <p className="text-lg font-normal tracking-wider mt-7 text-gray-300">
          © 2026 Class Technologies Inc.
        </p>
      </div>
    </footer>
  );
}
