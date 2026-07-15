import { Link } from "react-router-dom";
import instructor from "../assets/pics/instructure.jpg";
import { Play } from "lucide-react";
import students from "../assets/pics/students.jpg";
import classroomImg from "../assets/pics/teacher.jpg";

export default function About() {
  return (
    <>
      <section className="bg-[#FFFFFF] px-6 md:px-16 lg:px-20 py-16 sm:py-20 -mt-15">
        <div className="max-w-5xl mx-auto text-center">
          {/* Heading */}
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            <span className="text-[#2F327D]">What is</span>{" "}
            <span className="text-[#F48C06]">Skilline?</span>
          </h2>
          <p className="text-[#7C7C94] text-sm sm:text-base max-w-155 mx-auto mb-14 sm:mb-16 leading-relaxed">
            Skilline is a platform that allows educators to create online
            classes whereby they can store the course materials online; manage
            assignments, quizzes and exams; monitor due dates; grade results and
            provide students with feedback all in one place.
          </p>

          {/* Two image cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 justify-items-center">
            {/* For Instructors */}
            <div className="relative rounded-2xl overflow-hidden w-full max-w-md h-[280px] sm:h-[300px] lg:h-[300px] group">
              <img
                src={instructor}
                alt="Instructor teaching a class"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/25 group-hover:bg-black/35 transition" />

              <div className="relative z-10 h-full flex flex-col items-center justify-center gap-4">
                <h3 className="text-[#FFFFFF] text-lg sm:text-xl font-bold tracking-wide">
                  FOR INSTRUCTORS
                </h3>
                <Link
                  to="/instructors"
                  className="inline-flex items-center justify-center px-6 py-2.5 rounded-full border border-[#FFFFFF] text-[#FFFFFF] text-sm font-medium hover:bg-white hover:text-[#1E1B4B] transition"
                >
                  Start a class today
                </Link>
              </div>
            </div>

            {/* For Students */}
            <div className="relative rounded-2xl overflow-hidden w-full max-w-md h-[280px] sm:h-[300px] lg:h-[300px] group">
              <img
                src={students}
                alt="Students studying together"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/25 group-hover:bg-black/35 transition" />

              <div className="relative z-10 h-full flex flex-col items-center justify-center gap-4">
                <h3 className="text-white text-lg sm:text-xl font-bold tracking-wide">
                  FOR STUDENTS
                </h3>
                <Link
                  to="/students"
                  className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#28AFDA] text-white text-sm font-semibold hover:bg-[#1BA9C1] transition"
                >
                  Enter access code
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-white px-6 md:px-16 lg:px-20 py-16 sm:py-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-12 lg:gap-16">
          {/* Left - Text content */}
          <div className="relative max-w-md mx-auto md:mx-0 text-center md:text-left">
            {/* Decorative circle behind heading start */}
            <div className="absolute -top-2 left-1/2 -translate-x-[calc(50%+90px)] md:left-0 md:-top- md:translate-x-0 w-9 h-9 rounded-full bg-[#F4B767]/15  " />

            <h2 className="text-2xl lg:w-150 sm:text-3xl font-medium leading-snug mb-5 ">
              <span className="text-[#2F327D] w-150 z-5">
                Everything you can do in a physical classroom,
              </span>{" "}
              <span className="text-[#F48C06]">you can do with Skilline</span>
            </h2>

            <p className="text-gray-500 text-sm sm:text-base leading-relaxed mb-6 max-w-sm mx-auto md:mx-0">
              Skilline's school management software helps traditional and online
              schools manage scheduling, attendance, payments and virtual
              classrooms all in one secure cloud-based system.
            </p>

            <a
              href="#"
              className="inline-block text-sm font-semibold text-[#1E1B4B] underline underline-offset-4 hover:text-[#F97316] transition"
            >
              Learn more
            </a>
          </div>

          {/* Right - Video thumbnail with decorative frame accents */}
          <div className="relative max-w-md mx-auto md:mx-0 md:ml-auto">
            {/* Top-left decorative bracket */}
            <div className="absolute -top-4 -left-4 w-14 h-14 border-t-4 border-l-4 border-[#22C1DC] rounded-tl-2xl z-0" />

            {/* Bottom-right decorative bracket */}
            <div className="absolute -bottom-4 -right-4 w-14 h-14 border-b-4 border-r-4 border-[#F97316] rounded-br-2xl z-0" />

            {/* Image with play button */}
            <div className="relative rounded-2xl overflow-hidden shadow-lg z-10">
              <img
                src={classroomImg}
                alt="Teacher and students in a classroom"
                className="w-full h-[240px] sm:h-[280px] lg:h-[300px] object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <button
                  aria-label="Play video"
                  className="w-14 h-14 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-lg transition"
                >
                  <Play
                    size={18}
                    className="text-[#1E1B4B] fill-[#1E1B4B] ml-0.5"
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
