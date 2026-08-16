import React from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode } from "swiper/modules";

import "swiper/css";
import "swiper/css/free-mode";


// =========================================================
// CLIENT LOGOS
// =========================================================

const rowOneLogos = [
  "/assets/images/brand_logo/brand/1.png",
  "/assets/images/brand_logo/brand/2.png",
  "/assets/images/brand_logo/brand/3.png",
  "/assets/images/brand_logo/brand/4.png",
  "/assets/images/brand_logo/brand/5.png",
  "/assets/images/brand_logo/brand/6.png",
  "/assets/images/brand_logo/brand/7.png",
  "/assets/images/brand_logo/brand/8.png",
];

const rowTwoLogos = [
  "/assets/images/brand_logo/brand/9.png",
  "/assets/images/brand_logo/brand/10.png",
  "/assets/images/brand_logo/brand/11.png",
  "/assets/images/brand_logo/brand/12.png",
  "/assets/images/brand_logo/brand/13.png",
  "/assets/images/brand_logo/brand/14.png",
  "/assets/images/brand_logo/brand/15.avif",
  "/assets/images/brand_logo/brand/16.png",
];


// =========================================================
// LOGO CARD
// =========================================================

const LogoCard = ({ logo, index, row }) => {
  return (
    <div
      className={`
        group
        flex
        h-[78px]
        w-[180px]
        sm:h-[82px]
        sm:w-[200px]
        shrink-0
        items-center
        justify-center
        rounded-[10px]
        border
        border-slate-200
        bg-white
        px-4
        shadow-[0_4px_12px_rgba(0,0,0,0.08)]
        transition-all
        duration-300
        hover:-translate-y-1
        hover:shadow-[0_10px_25px_rgba(0,0,0,0.15)]
      `}
      style={{
        marginTop:
          row === "row1"
            ? index % 2 === 0
              ? "0px"
              : "20px"
            : index % 2 === 0
              ? "20px"
              : "0px",
      }}
    >
      <img
        src={logo}
        alt={`Client ${index + 1}`}
        className="
          h-[52px]
          w-full
          object-contain
          opacity-90
          transition-all
          duration-300
          group-hover:scale-105
          group-hover:opacity-100
        "
      />
    </div>
  );
};


// =========================================================
// CLIENT TRUST COMPONENT
// =========================================================

const ClientTrust = () => {
  return (
    <section
      className="
        relative
        w-full
        overflow-hidden
        bg-[#020617]
        py-[55px]
        sm:py-[65px]
        lg:py-[75px]
        text-white
      "
    >

      {/* =====================================================
          BACKGROUND GLOW
      ===================================================== */}

      <div
        className="
          pointer-events-none
          absolute
          left-1/2
          top-[-250px]
          h-[500px]
          w-[700px]
          -translate-x-1/2
          rounded-full
          bg-blue-600/10
          blur-[120px]
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          bottom-[-250px]
          left-1/2
          h-[500px]
          w-[700px]
          -translate-x-1/2
          rounded-full
          bg-indigo-600/10
          blur-[120px]
        "
      />


      {/* =====================================================
          HEADING
      ===================================================== */}

      <div
        className="
          relative
          z-10
          mx-auto
          max-w-[900px]
          px-5
          text-center
        "
      >

        <h2
          className="
            text-[clamp(2rem,5vw,3.5rem)]
            font-bold
            leading-[1.15]
            tracking-[-0.04em]
            text-white
          "
        >
          Built on Trust.
          <br className="sm:hidden" />

          {" "}

          <span className="relative inline-block text-blue-400">

            Globally Proven Through Results.

            {/* Underline */}
            <span
              className="
                absolute
                bottom-[-2px]
                left-0
                -z-10
                h-[7px]
                w-full
                rounded-full
                bg-blue-500/30
              "
            />

          </span>
        </h2>


        {/* =================================================
            DESCRIPTION
        ================================================= */}

        <p
          className="
            mx-auto
            mt-5
            max-w-[650px]
            text-[14px]
            leading-[1.7]
            text-slate-400
            sm:text-[15px]
          "
        >
          The best measure of our work isn't what we say.
          It's the businesses that continue to trust us
          with their transformation.
        </p>

      </div>


      {/* =====================================================
          LOGO SLIDER AREA
      ===================================================== */}

      <div
        className="
          relative
          z-10
          mt-[45px]
          w-full
        "
      >

        {/* ===================================================
            LEFT FADE
        =================================================== */}

        <div
          className="
            pointer-events-none
            absolute
            left-0
            top-0
            z-20
            h-full
            w-[70px]
            bg-gradient-to-r
            from-[#020617]
            to-transparent
            sm:w-[120px]
            lg:w-[180px]
          "
        />


        {/* ===================================================
            RIGHT FADE
        =================================================== */}

        <div
          className="
            pointer-events-none
            absolute
            right-0
            top-0
            z-20
            h-full
            w-[70px]
            bg-gradient-to-l
            from-[#020617]
            to-transparent
            sm:w-[120px]
            lg:w-[180px]
          "
        />


        {/* ===================================================
            ROW 1
            LEFT → RIGHT
        =================================================== */}

        <div className="relative">

          <Swiper
            modules={[Autoplay, FreeMode]}
            slidesPerView="auto"
            spaceBetween={18}
            loop={true}
            freeMode={{
              enabled: true,
              momentum: false,
            }}
            allowTouchMove={false}
            speed={5000}
            autoplay={{
              delay: 0,
              disableOnInteraction: false,
              pauseOnMouseEnter: false,
              reverseDirection: true,
            }}
            className="client-swiper-row"
          >

            {/* Duplicate logos for smooth loop */}

            {[...rowOneLogos, ...rowOneLogos, ...rowOneLogos].map(
              (logo, index) => (
                <SwiperSlide
                  key={`row1-${index}`}
                  className="!h-[105px] !w-[180px] sm:!w-[200px]"
                >
                  <LogoCard
                    logo={logo}
                    index={index}
                    row="row1"
                  />
                </SwiperSlide>
              )
            )}

          </Swiper>

        </div>


        {/* ===================================================
            ROW 2
            RIGHT → LEFT
        =================================================== */}

        <div className="relative mt-[12px]">

          <Swiper
            modules={[Autoplay, FreeMode]}
            slidesPerView="auto"
            spaceBetween={18}
            loop={true}
            freeMode={{
              enabled: true,
              momentum: false,
            }}
            allowTouchMove={false}
            speed={5000}
            autoplay={{
              delay: 0,
              disableOnInteraction: false,
              pauseOnMouseEnter: false,
              reverseDirection: false,
            }}
            className="client-swiper-row"
          >

            {/* Duplicate logos for smooth loop */}

            {[...rowTwoLogos, ...rowTwoLogos, ...rowTwoLogos].map(
              (logo, index) => (
                <SwiperSlide
                  key={`row2-${index}`}
                  className="!h-[105px] !w-[180px] sm:!w-[200px]"
                >
                  <LogoCard
                    logo={logo}
                    index={index}
                    row="row2"
                  />
                </SwiperSlide>
              )
            )}

          </Swiper>

        </div>

      </div>


      {/* =====================================================
          BOTTOM SPACE
      ===================================================== */}

      <div className="h-[15px]" />

    </section>
  );
};

export default ClientTrust;