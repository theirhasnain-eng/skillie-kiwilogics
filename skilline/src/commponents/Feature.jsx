import { Grid2x2, Blocks, Users } from "lucide-react";

import {
  teacher,
  venice,
  discussion,
  tools,
  classroomImg,
} from "../assets/pics.js";

const SECTION_PADDING =
  "px-4 sm:px-6 md:px-16 lg:px-20 py-12 sm:py-16 md:py-20";
const CONTAINER = "max-w-6xl mx-auto";
const ROW =
  "grid grid-cols-1 lg:grid-cols-2 items-center gap-8 sm:gap-10 lg:gap-16";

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

function FeatureText({ children, className = "" }) {
  return (
    <div
      className={`w-full max-w-xl mx-auto lg:mx-0 text-center lg:text-left px-2 sm:px-0 ${className}`}
    >
      {children}
    </div>
  );
}

export default function Feature() {
  return (
    <>
      <section className={`bg-white ${SECTION_PADDING}`} id="features">
        <div className="text-center mb-10 sm:mb-14 md:mb-20 px-2">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">
            <span className="text-[#1E1B4B]">Our</span>{" "}
            <span className="text-[#F97316]">Features</span>
          </h2>
          <p className="text-gray-500 text-sm sm:text-base max-w-xl mx-auto">
            This very extraordinary feature, can make learning activities more
            efficient
          </p>
        </div>

        <div className={`${CONTAINER} ${ROW}`}>
          <div className="relative w-full max-w-xl mx-auto lg:mx-0 overflow-hidden px-2 sm:px-0">
            <div className="absolute -top-8 sm:-top-12 left-4 sm:left-9 w-12 h-12 sm:w-20 sm:h-20 rounded-full bg-[#33EFA0] pointer-events-none">
              <span className="absolute top-0 left-12 sm:left-20 w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-[#33D9EF]" />
            </div>
            <div className="absolute -bottom-4 sm:-bottom-6 right-4 sm:right-8 w-16 h-16 sm:w-24 sm:h-24 rounded-full bg-[#565CDD] pointer-events-none">
              <span className="absolute bottom-2 sm:bottom-3 -left-4 sm:-left-6 w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-[#F56666]" />
            </div>

            <div className="relative rounded-2xl overflow-hidden z-10">
              <img
                src={classroomImg}
                alt="Teacher and students in a classroom"
                className="w-full h-[200px] sm:h-[240px] md:h-[280px] lg:h-[300px] object-cover"
              />
            </div>
          </div>

          <FeatureText>
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold leading-snug mb-6 sm:mb-8">
              <span className="text-[#2F327D]">A </span>
              <span className="text-[#F48C06]">user interface</span>{" "}
              <span className="text-[#2F327D]">designed for the classroom</span>
            </h3>

            <div className="space-y-5 sm:space-y-6 max-w-lg mx-auto lg:mx-0">
              {bullets.map(({ icon: Icon, iconColor, text }, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 sm:gap-4 text-left"
                >
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white shadow-md flex items-center justify-center flex-shrink-0">
                    <Icon size={16} className={iconColor} />
                  </div>
                  <p className="text-sm sm:text-base text-[#8B8B9F] leading-relaxed">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </FeatureText>
        </div>
      </section>

      <section className={`bg-white ${SECTION_PADDING} overflow-hidden`}>
        <div
          className={`${CONTAINER} flex flex-col gap-14 sm:gap-20 md:gap-28`}
        >
          <div className={ROW}>
            <FeatureText className="order-2 lg:order-1">
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold leading-snug mb-4 sm:mb-5">
                <span className="text-[#F48C06]">Tools</span>{" "}
                <span className="text-[#2F327D]">
                  For Teachers And Learners
                </span>
              </h3>
              <p className="text-[#8B8B9F] text-sm sm:text-base leading-relaxed">
                Class has a dynamic set of teaching tools built to be deployed
                and used during class. Teachers can handout assignments in
                real-time for students to complete and submit.
              </p>
            </FeatureText>

            <div className="relative w-full max-w-md mx-auto lg:mx-0 order-1 lg:order-2 px-2 sm:px-0">
              <div className="w-10 h-1 rounded-full bg-[#22C1DC] mx-auto mb-3" />
              <img
                src={teacher}
                alt="Student holding books"
                className="relative z-10 w-full max-h-[280px] sm:max-h-none h-auto object-contain"
              />
            </div>
          </div>

          <div className={ROW}>
            <div className="w-full max-w-md mx-auto lg:mx-0 rounded-xl overflow-hidden px-2 sm:px-0">
              <img
                src={venice}
                alt="Venice canal scene"
                className="w-full h-auto max-h-[240px] sm:max-h-[320px] md:max-h-[400px] lg:max-h-none object-contain mx-auto"
              />
            </div>

            <FeatureText>
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold leading-snug mb-4 sm:mb-5">
                <span className="text-[#2F327D]">Assessments, </span>
                <span className="text-[#F48C06]">Quizzes</span>
                <span className="text-[#2F327D]">, Tests</span>
              </h3>
              <p className="text-[#8B8B9F] text-sm sm:text-base leading-relaxed">
                Easily launch live assignments, quizzes, and tests. Student
                results are automatically entered in the online gradebook.
              </p>
            </FeatureText>
          </div>
        </div>
      </section>

      <section className={`bg-white ${SECTION_PADDING}`}>
        <div className={`${CONTAINER} ${ROW}`}>
          <FeatureText className="order-2 lg:order-1">
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold leading-snug mb-6 sm:mb-8">
              <span className="text-[#F48C06]">Class Management </span>
              <span className="text-[#2F327D]">Tools For Educators</span>
            </h3>
            <p className="text-[#8B8B9F] text-sm sm:text-base leading-relaxed">
              Class provides tools to help run and manage the class such as
              Class Roaster, Attendance and more. With the Gradebook, teachers
              can review and grade tests and quizzes in real-time.
            </p>
          </FeatureText>

          <div className="w-full max-w-xl mx-auto lg:mx-0 order-1 lg:order-2 px-2 sm:px-0">
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src={tools}
                alt="Teacher and students in a classroom"
                className="w-full h-[200px] sm:h-[240px] md:h-[280px] lg:h-[300px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className={`bg-white ${SECTION_PADDING}`}>
        <div className={`${CONTAINER} ${ROW}`}>
          <div className="relative w-full flex justify-center lg:justify-start px-2 sm:px-0">
            <img
              src={discussion}
              alt="Private one-on-one discussion interface"
              className="w-full max-w-xs sm:max-w-sm md:max-w-md h-auto object-contain"
            />
          </div>

          <FeatureText>
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold leading-snug mb-4 sm:mb-5">
              <span className="text-[#2F327D]">One-on-One </span>
              <span className="text-[#F48C06]">Discussions</span>
            </h3>
            <p className="text-[#8B8B9F] text-sm sm:text-base leading-relaxed">
              Teachers and teacher assistants can talk with students privately
              without leaving the Zoom environment.
            </p>
          </FeatureText>
        </div>
      </section>
    </>
  );
}
