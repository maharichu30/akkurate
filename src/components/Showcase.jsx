import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

const showcaseItems = [
  {
    image: "/assets/images/thumbs/show-case-img1.png",
    category: "Performance Marketing",
    title: "Mobile Application Development",
  },
  {
    image: "/assets/images/thumbs/show-case-img2.png",
    category: "Excellent Performance",
    title: "Cloud Computing System",
  },
  {
    image: "/assets/images/thumbs/show-case-img3.png",
    category: "Excellent Performance",
    title: "Mobile Application Development",
  },
  {
    image: "/assets/images/thumbs/show-case-img4.png",
    category: "Excellent Performance",
    title: "Creative Complete Data Setup",
  },
  {
    image: "/assets/images/thumbs/show-case-img3.png",
    category: "Excellent Performance",
    title: "Mobile Application Development",
  },
  {
    image: "/assets/images/thumbs/show-case-img2.png",
    category: "Excellent Performance",
    title: "Cloud Computing System",
  },
];

function Showcase() {
  return (
    <section className="overflow-hidden bg-[#071a45] py-[60px]">
      
      {/* =========================================
          SECTION HEADER
      ========================================== */}

      <div className="mx-auto mb-15 max-w-[602px] px-4 text-center">
        
        <span
          className="
            mb-3
            inline-block
            text-sm
            font-bold
            uppercase
            tracking-[0.15em]
            text-white/75
          "
        >
          Work Showcase
        </span>

        <h3
          className="
            mb-9
            text-3xl
            font-semibold
            leading-[1.04]
            text-white
            sm:text-4xl
            lg:text-5xl
          "
        >
          Case Studies &amp; Growth Stories
        </h3>

      </div>


      {/* =========================================
          SHOWCASE SLIDER
      ========================================== */}

      <Swiper
        modules={[Autoplay]}
        loop={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        speed={700}
        spaceBetween={24}
        slidesPerView={1.2}
        centeredSlides={false}
        breakpoints={{
          640: {
            slidesPerView: 2,
            spaceBetween: 24,
          },
          1024: {
            slidesPerView: 3,
            spaceBetween: 28,
          },
          1440: {
            slidesPerView: 4,
            spaceBetween: 30,
          },
        }}
        className="!overflow-visible"
      >

        {showcaseItems.map((item, index) => (
          <SwiperSlide key={index}>

            {/* =====================================
                CARD
            ====================================== */}

            <div className="group">

              {/* IMAGE WRAPPER */}

              <div className="relative">

                <a
                  href="/project-details"
                  className="
                    block
                    h-full
                    w-full
                    max-h-[410px]
                    overflow-hidden
                    rounded-[28px]
                  "
                >

                  <img
                    src={item.image}
                    alt={item.title}
                    className="
                      h-full
                      min-h-[280px]
                      w-full
                      object-cover
                      transition-transform
                      duration-500
                      ease-out
                      group-hover:scale-[1.12]
                    "
                  />

                </a>


                {/* =================================
                    ARROW BUTTON
                ================================== */}

                <a
                  href="/project-details"
                  aria-label={`View ${item.title}`}
                  className="
                    absolute
                    right-8
                    top-8
                    flex
                    h-15
                    w-15
                    scale-0
                    items-center
                    justify-center
                    rounded-full
                    bg-white
                    text-2xl
                    text-[#081a4b]
                    opacity-0
                    transition-all
                    duration-300
                    group-hover:scale-100
                    group-hover:opacity-100
                    hover:-translate-y-1
                    hover:bg-[#1351D8]
                    hover:text-white
                  "
                >
                  ↗
                </a>

              </div>


              {/* =====================================
                  CARD CONTENT
              ====================================== */}

              <div className="mt-8">

                <span
                  className="
                    text-base
                    font-medium
                    text-white
                  "
                >
                  {item.category}
                </span>

                <h5 className="mt-1">

                  <a
                    href="/project-details"
                    className="
                      block
                      truncate
                      text-lg
                      font-semibold
                      text-white
                      transition-all
                      duration-300
                      hover:-translate-y-1
                      hover:text-[#1351D8]
                    "
                  >
                    {item.title}
                  </a>

                </h5>

              </div>

            </div>

          </SwiperSlide>
        ))}

      </Swiper>

    </section>
  );
}

export default Showcase;