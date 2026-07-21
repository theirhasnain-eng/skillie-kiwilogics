import { useState } from "react";
import { laptop, press, blackboard, investor } from "../assets/pics";

const SECTION_PADDING = "px-6 md:px-16 lg:px-20 py-16 sm:py-20";
const CONTAINER = "max-w-6xl mx-auto";

const newsArticles = [
  {
    id: 1,
    image: laptop,
    tag: "NEWS",
    title:
      "Class adds $30 million to its balance sheet for a Zoom-friendly edtech solution",
    description:
      "Class, launched less than a year ago by Blackboard co-founder Michael Chasen, integrates …",
  },
  {
    id: 2,
    image: press,
    tag: "PRESS RELEASE",
    title:
      "Class Technologies Inc. Closes $30 Million Series A Financing to Meet High Demand",
    description:
      "Class Technologies Inc., the company that created Class co-founder Michael Chasen,…",
  },
  {
    id: 3,
    image: investor,
    tag: "INVESTORS",
    title:
      "Zoom's earliest investors are betting millions on a better Zoom for schools",
    description:
      "Zoom was never created to be a consumer product.  than a year ago by Blackboard co-founder Michael Chasen,…",
  },
  {
    id: 4,
    image: blackboard,
    tag: "NEWS",
    title:
      "Former Blackboard CEO Raises $16M to Bring LMS Features to Zoom Classrooms",
    description:
      "This year, investors have reaped big financial betting on Zoom less than a year ago by Blackboard co-founder Michael Chasen,…",
  },
];

export default function Blogs() {
  const [selectedId, setSelectedId] = useState(newsArticles[0].id);

  const featured = newsArticles.find((a) => a.id === selectedId);
  const otherArticles = newsArticles.filter((a) => a.id !== selectedId);

  return (
    <section className={`bg-[#FFFFFF] ${SECTION_PADDING} `} id="blogs">
      <div className={CONTAINER}>
        {/* Heading */}
        <div className="text-center mb-20 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-3 text-[#2F327D]">
            Lastest News and Resources
          </h2>
          <p className="text-[#696984] text-sm sm:text-base">
            See the developments that have occurred to Skillines in the world
          </p>
        </div>

        {/* Two column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-10">
          {/* Left — Featured article (changes based on selection) */}
          <div className="w-full">
            <div className="rounded-2xl overflow-hidden mb-5">
              <img
                src={featured.image}
                alt={featured.title}
                className="w-full h-[220px] sm:h-[280px] lg:h-[320px] object-cover"
              />
            </div>

            <span className="inline-block bg-[#F4C467] text-[#252641] text-xs font-bold px-4 py-1.5 rounded-full mb-4">
              {featured.tag}
            </span>

            <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold text-[#252641] leading-snug mb-3">
              {featured.title}
            </h3>

            <p className="text-[#696984] text-sm sm:text-base leading-relaxed mb-4">
              {featured.description}
            </p>

            <a
              href="#"
              className="inline-block text-sm font-semibold text-[#696984] underline underline-offset-4 hover:text-[#F97316] transition"
            >
              Read more
            </a>
          </div>

          {/* Right — List of other articles (clickable) */}
          <div className="flex flex-col gap-6 sm:gap-8 lg:gap-10">
            {otherArticles.map((article) => (
              <button
                key={article.id}
                onClick={() => setSelectedId(article.id)}
                className="flex items-start text-left gap-4  group"
              >
                <div className="relative h-40  w-40 lg:w-60 md:w-70 rounded-xl overflow-hidden flex-shrink-0">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-40  lg:w-60 md:w-70 h-40 object-fill"
                  />
                  <span className="absolute bottom-4 ml-8   sm:text-sm bg-[#F4C467] text-[#252641] text-[9px] font-semibold px-2 py-0.5 rounded-full whitespace-nowrap">
                    {article.tag}
                  </span>
                </div>

                <div className="max-w-75">
                  <h4 className="text-sm lg:w-77   md:w-80  sm:w-60 sm:text-base font-semibold text-[#252641]   leading-7 group-hover:text-[#F97316] transition md:line-clamp-2 sm:line-clamp-3 line-clamp-2">
                    {article.title}
                  </h4>
                  <p className="text-xs lg:w-77 md:w-80 sm:w-60 leading-7 mt-5 sm:text-sm text-[#696984] sm:line-clamp-3 lg:line-clamp-2  md:line-clamp-2">
                    {article.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
