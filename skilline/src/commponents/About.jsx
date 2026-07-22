import { Play } from "lucide-react";

import { classroomImg, instructore, students } from "../assets/pics";

const SECTION_PADDING =
  "px-4 sm:px-6 md:px-16 lg:px-20 py-12 sm:py-16 md:py-20";

export default function About() {
  return (
    <>
      <section
        className={`bg-[#FFFFFF] ${SECTION_PADDING} -mt-8 sm:-mt-12 md:-mt-16`}
        id="about"
      >
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4 px-2">
            <span className="text-[#2F327D]">What is</span>{" "}
            <span className="text-[#F48C06]">Skilline?</span>
          </h2>
          <p className="text-[#7C7C94] text-sm sm:text-base max-w-3xl mx-auto mb-10 sm:mb-14 md:mb-16 leading-relaxed px-2">
            Skilline is a platform that allows educators to create online
            classes whereby they can store the course materials online; manage
            assignments, quizzes and exams; monitor due dates; grade results and
            provide students with feedback all in one place.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto">
            <div className="relative rounded-2xl overflow-hidden w-full h-[220px] sm:h-[260px] md:h-[300px] group">
              <img
                src={instructore}
                alt="Instructor teaching a class"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/25 group-hover:bg-black/35 transition" />

              <div className="relative z-10 h-full flex flex-col items-center justify-center gap-3 sm:gap-4 px-4">
                <h3 className="text-white text-base sm:text-lg md:text-xl font-bold tracking-wide text-center">
                  FOR INSTRUCTORS
                </h3>
                <a
                  href="#signup"
                  className="inline-flex items-center justify-center px-5 sm:px-6 py-2 sm:py-2.5 rounded-full border border-white text-white text-xs sm:text-sm font-medium hover:bg-white hover:text-[#1E1B4B] transition text-center"
                >
                  Start a class today
                </a>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden w-full h-[220px] sm:h-[260px] md:h-[300px] group">
              <img
                src={students}
                alt="Students studying together"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/25 group-hover:bg-black/35 transition" />

              <div className="relative z-10 h-full flex flex-col items-center justify-center gap-3 sm:gap-4 px-4">
                <h3 className="text-white text-base sm:text-lg md:text-xl font-bold tracking-wide text-center">
                  FOR STUDENTS
                </h3>
                <a
                  href="#signup"
                  className="inline-flex items-center justify-center px-5 sm:px-6 py-2 sm:py-2.5 rounded-full bg-[#28AFDA] text-white text-xs sm:text-sm font-semibold hover:bg-[#1BA9C1] transition text-center"
                >
                  Enter access code
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={`bg-white ${SECTION_PADDING}`}>
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-16">
          <div className="relative w-full max-w-lg mx-auto lg:mx-0 text-center lg:text-left px-2">
            <div className="relative mb-4 sm:mb-5">
              {/* Decorative circle - sits behind the text */}
              <div className="absolute lg:top-0 lg:-left-2 md:left-11 sm:left-11  w-10 h-10 rounded-full bg-[#F4B767] z-0" />

              <h2 className="relative z-10 text-xl sm:text-2xl lg:text-3xl font-medium leading-snug">
                <span className="text-[#2F327D]">
                  Everything you can do in a physical classroom,
                </span>{" "}
                <span className="text-[#F48C06]">you can do with Skilline</span>
              </h2>
            </div>

            <p className="text-gray-500 text-sm sm:text-base leading-relaxed mb-6 max-w-md mx-auto lg:mx-0">
              Skilline&apos;s school management software helps traditional and
              online schools manage scheduling, attendance, payments and virtual
              classrooms all in one secure cloud-based system.
            </p>

            <a
              href="#integration"
              className="inline-block text-sm font-semibold text-[#1E1B4B] underline underline-offset-4 hover:text-[#F97316] transition"
            >
              Learn more
            </a>
          </div>

          <div className="relative w-full max-w-md mx-auto lg:mx-0 lg:ml-auto px-4 sm:px-0">
            <div className="absolute -top-3 -left-3 sm:-top-4 sm:-left-4 w-10 h-10 sm:w-14 sm:h-14 border-t-4 border-l-4 border-[#22C1DC] rounded-tl-2xl z-0" />
            <div className="absolute -bottom-3 -right-3 sm:-bottom-4 sm:-right-4 w-10 h-10 sm:w-14 sm:h-14 border-b-4 border-r-4 border-[#F97316] rounded-br-2xl z-0" />

            <div className="relative rounded-2xl overflow-hidden shadow-lg z-10">
              <img
                src={classroomImg}
                alt="Teacher and students in a classroom"
                className="w-full h-[200px] sm:h-[240px] md:h-[280px] lg:h-[300px] object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <button
                  aria-label="Play video"
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-lg transition"
                >
                  <Play
                    size={18}
                    className="text-[#23BDEE] fill-[#23BDEE] ml-0.5"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
