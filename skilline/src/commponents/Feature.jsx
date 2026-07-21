import { Grid2x2, Blocks, Users, Play } from "lucide-react";
import { X, Check, Send } from "lucide-react";

import {
  teacher,
  venice,
  discussion,
  tools,
  classroomImg,
} from "../assets/pics.js";

/* ------------------------------------------------------------------ */
/*  Shared layout tokens — reused on every section below so everything
    lines up in the same straight column, at every screen size.        */
/* ------------------------------------------------------------------ */
const SECTION_PADDING = "px-6 md:px-16 lg:px-20 py-16 sm:py-20";
const CONTAINER = "max-w-6xl mx-auto";
const ROW = "grid grid-cols-1 md:grid-cols-2 items-center gap-10 lg:gap-16";

/* Bullet list data for the "user interface" feature list */
const bullets = [
  {
    icon: Grid2x2,
    iconColor: "text-[#4F46E5]",
    text: "Teachers don't get lost in the grid view and have a dedicated Podium space.",
  },
  {
    icon: Blocks,
    iconColor: "text-[#F97316]",
    text: "TA's and presenters can be moved to the front of the class.",
  },
  {
    icon: Users,
    iconColor: "text-[#F97316]",
    text: "Teachers can easily see all students and class data at one time.",
  },
];

export default function Feature() {
  return (
    <>
      {/* ============================================================ */}
      {/*  SECTION 1 — "Our Features" intro + classroom image + bullets */}
      {/* ============================================================ */}
      <section className={`bg-white ${SECTION_PADDING} `} id="features">
        {/* Section heading */}
        <div className="text-center mb-16 sm:mb-20">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">
            <span className="text-[#1E1B4B]">Our</span>{" "}
            <span className="text-[#F97316]">Features</span>
          </h2>
          <p className="text-gray-500 text-sm sm:text-base">
            This very extraordinary feature, can make learning activities more
            efficient
          </p>
        </div>

        <div className={`${CONTAINER} ${ROW}`}>
          {/* Left — classroom image with decorative circles */}
          <div className="relative w-full text-center md:text-left">
            <div className="absolute -top-12 left-9 w-20 h-20 rounded-full bg-[#33EFA0]">
              <span className="absolute top-0 left-20 w-4 h-4 rounded-full bg-[#33D9EF]" />
            </div>
            <div className="absolute -bottom-6 right-22 w-30 h-30 rounded-full bg-[#565CDD]">
              <span className="absolute bottom-3 right-30 w-4 h-4 rounded-full bg-[#F56666]" />
            </div>

            <div className="relative rounded-2xl overflow-hidden z-10">
              <img
                src={classroomImg}
                alt="Teacher and students in a classroom"
                className="w-full h-[240px] sm:h-[280px] lg:h-[300px] object-fill"
              />
            </div>
          </div>

          {/* Right — heading + bullet list */}
          <div className="relative w-full text-center md:text-left">
            <h3 className="text-2xl sm:text-3xl font-bold leading-snug mb-8">
              <span className="text-[#2F327D]">A </span>
              <span className="text-[#F48C06]">user interface</span>{" "}
              <span className="text-[#2F327D]">designed for the classroom</span>
            </h3>

            <div className="space-y-6">
              {bullets.map(({ icon: Icon, iconColor, text }, i) => (
                <div key={i} className="flex items-start gap-4 text-left">
                  <div className="w-9 h-9 rounded-full bg-white shadow-md flex items-center justify-center flex-shrink-0">
                    <Icon size={16} className={iconColor} />
                  </div>
                  <p className="text-sm sm:text-base text-[#8B8B9F] leading-relaxed">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  SECTION 2 — Tools for Teachers  +  Assessments/Quizzes/Tests  */}
      {/* ============================================================ */}
      <section className={`bg-white ${SECTION_PADDING} overflow-hidden`}>
        <div className={`${CONTAINER} flex flex-col gap-20 sm:gap-28`}>
          {/* --- Row 1: Tools For Teachers And Learners --- */}
          <div className={ROW}>
            {/* Left — text */}
            <div className="w-full text-center md:text-left">
              <h3 className="text-3xl sm:text-3xl font-bold leading-snug mb-5">
                <span className="text-[#F48C06]">Tools</span>{" "}
                <span className="text-[#2F327D]">For Teachers</span>
                <br className="hidden sm:block" />
                <span className="text-[#2F327D]"> And Learners</span>
              </h3>
              <p className="text-[#8B8B9F] text-sm sm:text-base leading-relaxed">
                Class has a dynamic set of teaching tools built to
                <br /> be deployed and used during class. Teachers can <br />{" "}
                handout assignments in real-time for students to <br /> complete
                and submit.
              </p>
            </div>

            {/* Right — person image */}
            <div className="relative w-full">
              <div className="w-10 h-1 rounded-full bg-[#22C1DC] mx-auto mb-3" />
              <img
                src={teacher}
                alt="Student holding books"
                className="relative z-10 w-full h-auto object-contain"
              />
            </div>
          </div>

          {/* --- Row 2: Assessments, Quizzes, Tests --- */}
          <div className={ROW}>
            {/* Left — quiz/venice image */}
            <div className="w-full rounded-xl overflow-hidden">
              <img
                src={venice}
                alt="Venice canal scene"
                className="w-full h-120 object-contain"
              />
            </div>

            {/* Right — text */}
            <div className="w-full text-center md:text-left">
              <h3 className="text-2xl sm:text-3xl font-bold leading-snug mb-5">
                <span className="text-[#2F327D]">Assessments, </span>
                <br className="hidden sm:block" />
                <span className="text-[#F48C06]">Quizzes</span>{" "}
                <span className="text-[#2F327D]">, Tests</span>
              </h3>
              <p className="text-[#8B8B9F] text-sm sm:text-base leading-relaxed">
                Easily launch live assignments, quizzes, and
                <br className="hidden md:block" /> tests. Student results are
                automatically entered in <br className="hidden md:block" />
                the online gradebook.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  SECTION 3 — Class Management Tools For Educators              */}
      {/* ============================================================ */}
      <section className={`bg-white ${SECTION_PADDING}`}>
        <div className={`${CONTAINER} ${ROW}`}>
          {/* Left — text */}
          <div className="w-full text-center md:text-left">
            <h3 className="text-2xl sm:text-3xl font-bold leading-snug mb-8">
              <span className="text-[#F48C06]">Class Management </span>
              <span className="text-[#2F327D]">Tools For Educators</span>
            </h3>
            <p className="text-[#8B8B9F] text-sm sm:text-base">
              Class provides tolls to help run and manage the class <br /> such
              as Class Roaster,Attendence and more. With the <br />{" "}
              Gradebook,teachers can review and grade tests and <br /> quizzes
              in real-time.
            </p>
          </div>

          {/* Right — classroom image */}
          <div className="w-full">
            <div className="relative rounded-2xl overflow-hidden z-10">
              <img
                src={tools}
                alt="Teacher and students in a classroom"
                className="w-full h-[240px] sm:h-[280px] lg:h-[300px] object-fill"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  SECTION 4 — discussion one to one               */}
      {/* ============================================================ */}

      <section className={`bg-white ${SECTION_PADDING}`}>
        <div className={`${CONTAINER} ${ROW}`}>
          {/* Left — discussion UI mockup image */}
          <div className="relative w-full flex justify-center md:justify-start">
            <img
              src={discussion}
              alt="Private one-on-one discussion interface"
              className="w-full max-w-md h-auto object-contain"
            />
          </div>

          {/* Right — heading + description */}
          <div className="w-full text-center md:text-left">
            <h3 className="text-2xl sm:text-3xl font-bold leading-snug mb-5">
              <span className="text-[#2F327D]">One-on-One</span>
              <br className="hidden sm:block" />
              <span className="text-[#F48C06]">Discussions</span>
            </h3>
            <p className="text-[#8B8B9F] text-sm sm:text-base leading-relaxed max-w-md mx-auto md:mx-0">
              Teachers and teacher assistants can talk with{" "}
              <br className="hidden md:block" /> students privately without
              leaving the Zoom <br /> environment.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
