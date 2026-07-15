import { Link } from "react-router-dom";
import { Play, BarChart3, Bell, CheckCircle2 } from "lucide-react";
import { FileText, Calendar, Users } from "lucide-react";
import pic from "../assets/header-pic.png";

const companies = ["Google", "NETFLIX", "airbnb", "amazon", "facebook", "Grab"];

const features = [
  {
    icon: FileText,
    iconBg: "bg-[#5B72EE]",
    title: "Online Billing, Invoicing, & Contracts",
    description:
      "Simple and secure control of your organization's financial and legal transactions. Send customized invoices and contracts",
  },
  {
    icon: Calendar,
    iconBg: "bg-[#F48C06]",
    title: "Easy Scheduling & Attendance Tracking",
    description:
      "Schedule and reserve classrooms at one campus or multiple campuses. Keep detailed records of student attendance",
  },
  {
    icon: Users,
    iconBg: "bg-[#29B9E7]",
    title: "Customer Tracking",
    description:
      "Automate and track emails to individuals or groups. Skilline's built-in system helps organize your organization",
  },
];

export default function Hero() {
  return (
    <>
      <section className="relative bg-[#FFF3E4] overflow-hidden  px-10  md:px-16 lg:px-25 pt-10 pb-10 rounded-b-[50%_80px]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-10">
          {/* Left - Text content */}
          <div className="max-w-2xl lg:pt-0 pt-25">
            <h1 className="text-4xl sm:text-5xl font-bold leading-tight mb-6">
              <span className="text-[#F48C06]">Studying</span>{" "}
              <span className="text-[#2F327D] w-2xl">
                Online is now much easier
              </span>
            </h1>

            <p className="text-gray-500 text-base mb-8 max-w-90">
              Skilline is an interesting platform that will teach you in a more
              interactive way.
            </p>

            <div className="flex items-center gap-6 flex-wrap">
              <Link
                to="/signup"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#F48C06] text-white font-semibold text-sm hover:bg-[#EA580C] transition shadow-md shadow-orange-200"
              >
                Join for Free
              </Link>
              <button className="inline-flex items-center gap-3 text-sm font-semibold text-[#1E1B4B] group">
                <span className="w-11 h-11 flex items-center justify-center rounded-full bg-white shadow-md group-hover:shadow-lg transition">
                  <Play
                    size={14}
                    className="text-[#23BDEE] fill-[#23BDEE] ml-0.5"
                  />
                </span>
                Watch how it works
              </button>
            </div>
          </div>

          <div className="relative w-full h-[285px] sm:h-[390px] md:h-[550px]">
            <img
              src={pic}
              alt="Student smiling with books"
              className="   w-[300px] sm:w-[400px] md:w-[550px]"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#FFFFFF] px-6 md:px-16 lg:px-20 py-14 sm:py-16">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-sm sm:text-base font-normal text-[#89899E] mb-8 sm:mb-10">
            Trusted by 5,000+ Companies Worldwide
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-6 sm:gap-x-12">
            {companies.map((name) => (
              <span
                key={name}
                className="text-xl sm:text-2xl font-bold text-[#C8C8DC] tracking-wide select-none"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[#FFFFFF]   px-6 md:px-16 lg:px-20 py-16 sm:py-20">
        <div className="max-w-5xl mx-auto text-center px-10  md:px-16 lg:px-25">
          {/* Heading */}
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            <span className="text-[#2F327D]">All-In-One</span>{" "}
            <span className="text-[#F48C06]">Cloud Software.</span>
          </h2>
          <p className="text-[#7C7C94] text-sm sm:text-base max-w-116 mx-auto mb-14 sm:mb-16">
            Skilline is one powerful online software suite that combines all the
            tools needed to run a successful school or office.
          </p>

          {/* Cards */}
          <div className=" card-main  flex  w-full h-auto justify-center">
            <div className="grid  grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 w-226  gap-10 sm:gap-10">
              {features.map(({ icon: Icon, iconBg, title, description }) => (
                <div
                  key={title}
                  className="relative bg-white rounded-2xl shadow-md hover:shadow-lg transition p-8 pt-14 text-center"
                >
                  {/* Icon circle - overlapping top edge of card */}
                  <div
                    className={`absolute -top-7 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full ${iconBg} flex items-center justify-center shadow-md`}
                  >
                    <Icon size={22} className="text-white" />
                  </div>

                  <h3 className="text-base sm:text-lg font-medium text-[#494C8D] mb-3 leading-snug">
                    {title}
                  </h3>
                  <p className="text-sm text-[#7C7C94] leading-relaxed mt-5">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
