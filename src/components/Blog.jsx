import React from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";


// =====================================================
// BLOG DATA
// =====================================================

const blogs = [
  {
    id: 1,
    title: "Decoding the future: AI's impact on the industries",
    description:
      "Our dedicated patent sit amet consectetur adipiscing elit Ut et massa me. Aliquam hendrerit urna vitae mattis...",
    image:
      "https://images.pexels.com/photos/3182763/pexels-photo-3182763.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Grow Your Business",
  },

  {
    id: 2,
    title:
      "Innovation unleashed: behind the scenes our AI breakthroughs",
    description:
      "Our dedicated patent sit amet consectetur adipiscing elit Ut et massa me. Aliquam hendrerit urna vitae mattis...",
    image:
      "https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "SEO Tips",
  },

  {
    id: 3,
    title: "Decoding the future: AI's impact on the industries",
    description:
      "Our dedicated patent sit amet consectetur adipiscing elit Ut et massa me. Aliquam hendrerit urna vitae mattis...",
    image:
      "https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Marketing Trends",
  },

  {
    id: 4,
    title:
      "Innovation unleashed: behind the scenes our AI breakthroughs",
    description:
      "Our dedicated patent sit amet consectetur adipiscing elit Ut et massa me. Aliquam hendrerit urna vitae mattis...",
    image:
      "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Content Strategy",
  },

  {
    id: 5,
    title: "Building a powerful brand identity in the modern era",
    description:
      "Our dedicated patent sit amet consectetur adipiscing elit Ut et massa me. Aliquam hendrerit urna vitae mattis...",
    image:
      "https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Brand Identity",
  },

  {
    id: 6,
    title: "The role of teamwork in driving digital innovation",
    description:
      "Our dedicated patent sit amet consectetur adipiscing elit Ut et massa me. Aliquam hendrerit urna vitae mattis...",
    image:
      "https://images.pexels.com/photos/3184325/pexels-photo-3184325.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Team Collaboration",
  },
];


// =====================================================
// BLOG COMPONENT
// =====================================================

const Blog = () => {
  return (
    <section
      className="
        relative
        z-[1]
        overflow-hidden
        bg-slate-50
        py-16
        sm:py-20
        lg:py-24
      "
    >

      {/* =================================================
          BACKGROUND SHAPE
      ================================================= */}

      <img
        src="/assets/images/shapes/shape-image.png"
        alt=""
        className="
          pointer-events-none
          absolute
          bottom-0
          left-0
          -z-[1]
          w-full
          opacity-60
        "
      />


      {/* =================================================
          CONTAINER
      ================================================= */}

      <div
        className="
          mx-auto
          max-w-7xl
          px-4
          sm:px-6
          lg:px-8
        "
      >

        {/* =================================================
            HEADING
        ================================================= */}

        <div className="mb-10 text-center sm:mb-12">

          <span
            className="
              text-xs
              font-bold
              uppercase
              tracking-[0.15em]
              text-[#002c7d]
              sm:text-sm
            "
          >
            Our Insights
          </span>

          <h2
            className="
              mt-2
              text-3xl
              font-bold
              leading-tight
              tracking-tight
              text-slate-900
              sm:text-4xl
              lg:text-[42px]
            "
          >
            Latest Blogs & Articles
          </h2>

        </div>


        {/* =================================================
            BLOG SWIPER
        ================================================= */}

        <Swiper
          modules={[Autoplay, Pagination]}

          /* -----------------------------------------------
             DESKTOP
             3 cards visible
          ----------------------------------------------- */

          slidesPerView={1}

          spaceBetween={20}

          /* -----------------------------------------------
             RESPONSIVE
          ----------------------------------------------- */

          breakpoints={{
            // Mobile
            0: {
              slidesPerView: 1,
              spaceBetween: 16,
            },

            // Small tablet
            640: {
              slidesPerView: 2,
              spaceBetween: 20,
            },

            // Desktop
            1024: {
              slidesPerView: 3,
              spaceBetween: 24,
            },
          }}

          /* -----------------------------------------------
             LOOP
          ----------------------------------------------- */

          loop={true}

          /* -----------------------------------------------
             AUTOPLAY
          ----------------------------------------------- */

          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}

          /* -----------------------------------------------
             ANIMATION SPEED
          ----------------------------------------------- */

          speed={800}

          /* -----------------------------------------------
             PAGINATION
          ----------------------------------------------- */

          pagination={{
            clickable: true,
            dynamicBullets: false,
          }}

          className="blog-swiper !pb-14"
        >

          {blogs.map((blog) => (
            <SwiperSlide key={blog.id} className="!h-auto">

              {/* =========================================
                  BLOG CARD
              ========================================= */}

              <article
                className="
                  group
                  flex
                  h-full
                  min-h-[470px]
                  flex-col
                  overflow-hidden
                  rounded-2xl
                  border
                  border-slate-200
                  bg-white
                  shadow-sm
                  transition-all
                  duration-300
                  hover:-translate-y-2
                  hover:shadow-xl
                "
              >

                {/* =======================================
                    IMAGE
                ======================================= */}

                <div className="h-[220px] overflow-hidden">

                  <img
                    src={blog.image}
                    alt={blog.alt}
                    className="
                      h-full
                      w-full
                      object-cover
                      transition-transform
                      duration-500
                      group-hover:scale-105
                    "
                  />

                </div>


                {/* =======================================
                    CONTENT
                ======================================= */}

                <div
                  className="
                    flex
                    flex-1
                    flex-col
                    p-5
                    sm:p-6
                  "
                >

                  {/* TITLE */}

                  <h3
                    className="
                      mb-3
                      text-lg
                      font-bold
                      leading-snug
                      text-slate-900
                      sm:text-xl
                    "
                  >
                    {blog.title}
                  </h3>


                  {/* DESCRIPTION */}

                  <p
                    className="
                      mb-6
                      flex-1
                      text-[14px]
                      leading-relaxed
                      text-slate-500
                      sm:text-[15px]
                    "
                  >
                    {blog.description}
                  </p>


                  {/* BUTTON */}

                  <a
                    href="/blog"
                    className="
                      mt-auto
                      inline-flex
                      w-fit
                      items-center
                      gap-2
                      rounded-lg
                      bg-blue-600
                      px-5
                      py-2.5
                      text-sm
                      font-semibold
                      text-white
                      transition-all
                      duration-300
                      hover:-translate-y-0.5
                      hover:bg-blue-700
                    "
                  >
                    Read more

                    <span
                      className="
                        transition-transform
                        duration-300
                        group-hover:translate-x-1
                      "
                    >
                      →
                    </span>

                  </a>

                </div>

              </article>

            </SwiperSlide>
          ))}

        </Swiper>

      </div>


      {/* =================================================
          SWIPER PAGINATION CUSTOM STYLE
      ================================================= */}

      <style>{`

        /* ================================================
           PAGINATION CONTAINER
        ================================================= */

        .blog-swiper .swiper-pagination {
          bottom: 0px !important;

          display: flex;
          align-items: center;
          justify-content: center;

          gap: 6px;
        }


        /* ================================================
           NORMAL DOT
        ================================================= */

        .blog-swiper .swiper-pagination-bullet {
          width: 9px;
          height: 9px;

          margin: 0 !important;

          opacity: 1;

          background: #cbd5e1;

          border-radius: 999px;

          transition:
            width 0.3s ease,
            background-color 0.3s ease,
            transform 0.3s ease;
        }


        /* ================================================
           ACTIVE DOT
        ================================================= */

        .blog-swiper .swiper-pagination-bullet-active {
          width: 28px;

          background: #2563eb;

          transform: scale(1);
        }


        /* ================================================
           MOBILE
        ================================================= */

        @media (max-width: 639px) {

          .blog-swiper .swiper-pagination-bullet {
            width: 8px;
            height: 8px;
          }

          .blog-swiper .swiper-pagination-bullet-active {
            width: 24px;
          }

        }

      `}</style>

    </section>
  );
};

export default Blog;