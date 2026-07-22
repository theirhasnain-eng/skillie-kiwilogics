import { ChevronRight } from "lucide-react";
import { logo1, logo2, logo3, logo4 } from "../assets/pics";

const SECTION_PADDING = "px-6 md:px-16 lg:px-20 py-16 sm:py-20";
const CONTAINER = "max-w-6xl mx-auto -mb-20";

const integrations = [
  { icon: logo1 },
  { icon: logo2 },
  { icon: logo3 },
  { icon: logo4 },
];

export default function Integration() {
  return (
    <section className={`bg-[#FFFFFF] ${SECTION_PADDING}`} id="integration">
      <div
        className={`${CONTAINER} grid grid-cols-1 lg:grid-cols-2 items-center gap-16 lg:gap-20`}
      >
        {/* Left — Integration logos grid */}
        <div className="grid grid-cols-2  gap-x-15 gap-y-15 max-w-90 mx-auto lg:mx-10">
          {integrations.map(({ icon }) => (
            <div
              key={name}
              className="flex flex-col items-center lg:items-start gap-3"
            >
              <img src={icon} className="w-25 h-25 object-fill" />
            </div>
          ))}
        </div>

        {/* Right — Text content */}
        <div className="text-center lg:text-left">
          <div className="flex items-center justify-center lg:justify-start gap-3 mb-4">
            <span className="w-8 h-px bg-[#8B8B9F]" />
            <span className="text-xs font-semibold tracking-widest text-[#8B8B9F]">
              INTEGRATIONS
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold leading-snug mb-5">
            <span className="text-[#2F327D]">
              200+ educational tools and platform{" "}
            </span>
            <span className="text-[#F48C06]">integrations</span>
          </h2>

          <p className="text-[#696984] text-sm sm:text-base leading-relaxed mb-8 max-w-md mx-auto lg:mx-0">
            Schoology has every tool your classroom needs and comes
            pre-integrated with more than 200+ tools, student information
            systems (SIS), and education platforms.
          </p>

          <a href="#about">
            <button className="inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full border border-[#F48C06] text-[#F48C06] text-sm font-semibold hover:bg-[#F48C06] hover:text-white transition group">
              See All Integrations
              <span className="w-8 h-8 rounded-full border border-[#F48C06] group-hover:bg-white flex items-center justify-center flex-shrink-0 transition">
                <ChevronRight size={16} className="text-[#F48C06]" />
              </span>
            </button>
          </a>
        </div>
      </div>
    </section>
  );
}
