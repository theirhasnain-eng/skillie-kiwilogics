import { useState } from "react";
import { ChevronRight, Star, X } from "lucide-react";

import { image, image1 } from "../assets/pics.js";

const SECTION_PADDING = "px-6 md:px-16 lg:px-20 py-16 sm:py-20";
const CONTAINER = "max-w-6xl mx-auto";

/* Testimonial slides — add/remove as needed */
const testimonials = [
  {
    id: 1,
    image: image1,
    quote:
      "Thank you so much for your help. It's exactly what I've been looking for. You won't regret it. It really saves me time and effort. Skilline is exactly what our business has been lacking.",
    name: "Gloria Rose",
    rating: 5,
    reviews: "12 reviews at Yelp",
  },
  {
    id: 2,
    image: image,
    quote:
      "Skilline completely changed how our teachers manage classes. Attendance, grading, and scheduling all live in one place now — it's been a huge time saver.",
    name: "Daniel Osei",
    rating: 5,
    reviews: "8 reviews at Yelp",
  },
  {
    id: 3,
    image: image1,
    quote:
      "Our students love how easy it is to join classes and submit assignments. Support has also been fantastic whenever we've had questions.",
    name: "Amara Chen",
    rating: 4,
    reviews: "20 reviews at Yelp",
  },
];

export default function Testimonial() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: "", message: "" });

  const active = testimonials[activeIndex];

  const handleNextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handleOpenModal = () => {
    setIsModalOpen(true);
    setIsSubmitted(false);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setFormData({ name: "", message: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // wire up your real submit logic here (API call, etc.)
    console.log("Assessment submitted:", formData);
    setIsSubmitted(true);

    // auto-close the modal shortly after showing a success state
    setTimeout(() => {
      setIsModalOpen(false);
      setFormData({ name: "", message: "" });
      setIsSubmitted(false);
    }, 1500);
  };

  return (
    <section className={`bg-[#FFFFFF] ${SECTION_PADDING} `} id="testimonial">
      <div
        className={`${CONTAINER} grid grid-cols-1 lg:grid-cols-2 items-center gap-12 lg:gap-16`}
      >
        {/* Left — text content */}
        <div className="text-center lg:text-left">
          <div className="flex items-center justify-center lg:justify-start gap-3 mb-4">
            <span className="w-8 h-px bg-[#8B8B9F]" />
            <span className="text-xs font-semibold tracking-widest text-[#8B8B9F]">
              TESTIMONIAL
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold text-[#2F327D] mb-6">
            What They Say?
          </h2>

          <p className="text-[#696984] text-sm sm:text-base leading-relaxed mb-4 max-w-md mx-auto lg:mx-0">
            Skilline has got more than 100k positive ratings from our users
            around the world.Some of the students and teachers were greatly
            helped by the Skilline. Are you too? Please give your assessment
          </p>

          <button
            onClick={handleOpenModal}
            className="inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full border border-[#F48C06] text-[#F48C06] text-sm font-semibold hover:bg-[#F48C06] hover:text-white transition group"
          >
            Write your assessment
            <span className="w-8 h-8 rounded-full border border-[#F48C06] group-hover:bg-white flex items-center justify-center flex-shrink-0 transition">
              <ChevronRight size={16} className="text-[#F48C06]" />
            </span>
          </button>
        </div>

        {/* Right — image + slider + quote card */}
        <div className="relative max-w-sm mx-auto lg:max-w-100 lg:mx-0 lg:-ml-5">
          {/* Decorative colored bar behind image */}
          <div className="absolute -left-3 top-6 bottom-6 w-4 rounded-full bg-[#F97362] -z-10" />

          {/* Main image */}
          <div className="relative rounded-3xl overflow-hidden bg-[#A9D8E8] h-[340px] sm:h-[380px]">
            <img
              src={active.image}
              alt={active.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Slide/next button */}
          <button
            onClick={handleNextSlide}
            aria-label="Next testimonial"
            className="absolute top-1/2 -translate-y-1/2 right-4 w-11 h-11 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-gray-50 transition z-20"
          >
            <ChevronRight size={18} className="text-[#2F327D]" />
          </button>

          {/* Quote card - overlapping bottom */}
          {/* Quote card - overlapping bottom */}
          <div className="absolute -bottom-25 w-80 lg:w-130 md:w-110 sm:w-75  left-4 right-4 sm:left-10 sm:right-0 bg-white rounded-2xl shadow-[0_20px_50px_-12px_rgba(0,0,0,0.15)] p-6">
            <p className="text-sm text-gray-500 leading-relaxed mb-5">
              "{active.quote}"
            </p>

            <div className="flex items-center justify-between border-t border-gray-100 pt-4">
              <p className="text-sm font-bold text-[#2F327D]">{active.name}</p>

              <div className="text-right">
                <div className="flex items-center gap-0.5 justify-end mb-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={13}
                      className={
                        i < active.rating
                          ? "text-[#F48C06] fill-[#F48C06]"
                          : "text-gray-200 fill-gray-200"
                      }
                    />
                  ))}
                </div>
                <p className="text-[11px] text-gray-400">{active.reviews}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Write Assessment Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center px-6 z-[100]"
          onClick={handleCloseModal}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 sm:p-8 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={handleCloseModal}
              aria-label="Close"
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition"
            >
              <X size={20} />
            </button>

            {!isSubmitted ? (
              <>
                <h3 className="text-xl font-bold text-[#2F327D] mb-1">
                  Write your assessment
                </h3>
                <p className="text-sm text-gray-500 mb-6">
                  Tell us about your experience with Skilline.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="John Doe"
                      className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#F48C06] transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1.5">
                      Your Assessment
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Share your experience..."
                      className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#F48C06] transition resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#F48C06] hover:bg-[#EA580C] text-white font-semibold text-sm py-3 rounded-full transition"
                  >
                    Submit Assessment
                  </button>
                </form>
              </>
            ) : (
              <div className="text-center py-6">
                <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                  <span className="text-green-600 text-2xl">✓</span>
                </div>
                <h3 className="text-lg font-bold text-[#2F327D] mb-1">
                  Thank you!
                </h3>
                <p className="text-sm text-gray-500">
                  Your assessment has been submitted successfully.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
