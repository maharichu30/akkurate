import React from "react";

function About() {
  return (
    <section className="bg-[#f8f9fc] py-3">
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-8">

        {/* =====================================================
            MAIN WHITE CONTAINER
        ===================================================== */}

        <div
          className="
            rounded-[50px]
            bg-white
            px-5
            py-10
            sm:px-8
            lg:px-12
            xl:px-16
            2xl:px-20
          "
        >

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">

            {/* =================================================
                LEFT SIDE - ABOUT CARDS
            ================================================= */}

            <div className="relative h-full pr-0 lg:pr-8">

              <div className="grid h-full grid-cols-1 gap-2 sm:grid-cols-2">

                {/* =============================================
                    CARD 1 - 88%
                ============================================= */}

                <div className="min-h-[300px]">
                  <div
                    className="
                      flex
                      h-full
                      min-h-[300px]
                      flex-col
                      items-center
                      justify-center
                      rounded-3xl
                      bg-[#1455d9]
                      p-8
                      text-center
                    "
                  >

                    <h3
                      className="
                        mb-9
                        inline-flex
                        items-center
                        gap-3
                        text-3xl
                        font-bold
                        text-white
                      "
                    >
                      <span className="flex">
                        <img
                          src="/assets/images/icons/arrow-up.svg"
                          alt=""
                          className="h-7 w-7"
                        />
                      </span>

                      88%
                    </h3>

                    <p className="text-sm leading-6 text-white">
                      Average revenue growth for per successful clients
                    </p>

                  </div>
                </div>

                {/* =============================================
                    CARD 2 - MODEL IMAGE
                ============================================= */}

                <div className="relative min-h-[300px]">

                  <div
                    className="
                      relative
                      flex
                      h-full
                      min-h-[300px]
                      items-end
                      justify-center
                      overflow-hidden
                      rounded-3xl
                      bg-[#101b48]
                    "
                  >

                    <img
                      src="/assets/images/thumbs/model.png"
                      alt="Model"
                      className="
                        absolute
                        bottom-0
                        left-1/2
                        w-[90%]
                        -translate-x-1/2
                        object-contain
                        object-bottom
                      "
                    />

                  </div>

                  {/* ===========================================
                      CLIENT SATISFACTION
                  =========================================== */}

                  <div
                    className="
                      absolute
                      right-2
                      top-[190px]
                      z-10
                      flex
                      items-center
                      gap-3
                      rounded-lg
                      border-b-[3px]
                      border-[#1455d9]
                      bg-white
                      px-4
                      py-2
                      shadow-[0_10px_30px_rgba(0,0,0,0.10)]
                    "
                  >

                    <span
                      className="
                        flex
                        h-10
                        w-10
                        items-center
                        justify-center
                        rounded-xl
                        bg-neutral-200
                        text-neutral-500
                      "
                    >
                      <span className="text-lg">
                        ☺
                      </span>
                    </span>

                    <div>
                      <h6 className="text-base font-bold text-black">
                        99.8%
                      </h6>

                      <p className="whitespace-nowrap text-xs font-medium text-neutral-500">
                        Client Satisfaction
                      </p>
                    </div>

                  </div>

                </div>

                {/* =============================================
                    CARD 3 - 78%
                ============================================= */}

                <div className="min-h-[300px]">

                  <div
                    className="
                      flex
                      h-full
                      min-h-[300px]
                      flex-col
                      items-center
                      justify-center
                      rounded-3xl
                      bg-[#101b48]
                      p-8
                      text-center
                    "
                  >

                    {/* CIRCLE */}

                    <div className="relative flex h-[125px] w-[125px] items-center justify-center">

                      <svg
                        className="absolute inset-0 h-full w-full -rotate-90"
                        viewBox="0 0 120 120"
                      >

                        {/* Background circle */}

                        <circle
                          cx="60"
                          cy="60"
                          r="50"
                          fill="none"
                          stroke="rgba(255,255,255,0.20)"
                          strokeWidth="8"
                        />

                        {/* Progress circle */}

                        <circle
                          cx="60"
                          cy="60"
                          r="50"
                          fill="none"
                          stroke="white"
                          strokeWidth="8"
                          strokeLinecap="round"
                          strokeDasharray="314"
                          strokeDashoffset="69"
                        />

                      </svg>

                      <span className="relative z-10 text-2xl font-bold text-white">
                        78%
                      </span>

                    </div>

                    <p className="mt-5 text-sm leading-6 text-white">
                      Average revenue growth for per successful clients
                    </p>

                  </div>

                </div>

                {/* =============================================
                    CARD 4 - ROTATING / DRAG TAGS
                ============================================= */}

                <div className="min-h-[300px]">

                  <div
                    className="
                      flex
                      h-full
                      min-h-[300px]
                      flex-col
                      items-center
                      justify-center
                      gap-4
                      overflow-hidden
                      rounded-3xl
                      bg-[#f4f5ff]
                    "
                  >

                    {/* CYBERSECURITY */}

                    <span
                      className="
                        cursor-grab
                        select-none
                        whitespace-nowrap
                        rounded-full
                        bg-[#101b48]
                        px-9
                        py-1.5
                        text-sm
                        font-semibold
                        text-white
                        transition
                        duration-300
                        hover:scale-105
                        active:cursor-grabbing
                      "
                    >
                      Cybersecurity
                    </span>

                    {/* INFRASTRUCTURE */}

                    <span
                      className="
                        cursor-grab
                        select-none
                        whitespace-nowrap
                        rounded-full
                        bg-[#ec4899]
                        px-5
                        py-1.5
                        text-sm
                        font-semibold
                        text-white
                        transition
                        duration-300
                        hover:scale-105
                        active:cursor-grabbing
                      "
                    >
                      Infrastructure Management
                    </span>

                    {/* OPERATIONAL */}

                    <span
                      className="
                        cursor-grab
                        select-none
                        whitespace-nowrap
                        rounded-full
                        bg-[#1455d9]
                        px-9
                        py-1.5
                        text-sm
                        font-semibold
                        text-white
                        transition
                        duration-300
                        hover:scale-105
                        active:cursor-grabbing
                      "
                    >
                      Operational Excellence
                    </span>

                  </div>

                </div>

              </div>

            </div>

            {/* =================================================
                RIGHT SIDE - ABOUT CONTENT
            ================================================= */}

            <div className="relative">

              <div
                className="
                  rounded-[40px]
                  bg-white
                  px-6
                  py-10
                  shadow-[0_10px_50px_rgba(0,0,0,0.06)]
                  sm:px-8
                  lg:px-10
                  xl:px-11
                  xl:py-12
                "
              >

                {/* =============================================
                    ABOUT TITLE
                ============================================= */}

                <div className="mb-8">

                  <span
                    className="
                      mb-2
                      inline-block
                      text-lg
                      font-bold
                      uppercase
                      tracking-wide
                      text-black
                    "
                  >
                    About Us
                  </span>

                  <h3
                    className="
                      text-3xl
                      font-light
                      leading-[1.04]
                      tracking-[-1px]
                      text-black
                      sm:text-4xl
                      xl:text-[44px]
                    "
                  >
                    <span className="block">
                      Bored of campaigns?
                    </span>

                    <span className="block font-semibold">
                      We deliver growth.
                    </span>
                  </h3>

                </div>

                {/* =============================================
                    ABOUT ITEMS
                ============================================= */}

                <div className="flex flex-col gap-6">

                  {/* ===========================================
                      ITEM 1
                  =========================================== */}

                  <div className="flex items-start gap-5">

                    <span
                      className="
                        flex
                        w-14
                        shrink-0
                        items-center
                        justify-center
                      "
                    >
                      <img
                        src="/assets/Gifs/bulb.gif"
                        alt="We Start With Questions, Not Assumptions"
                        className="h-auto w-14 object-contain"
                      />
                    </span>

                    <div>

                      <h6 className="mb-3 text-base font-bold text-black">
                        We Start With Questions, Not Assumptions
                      </h6>

                      <p className="max-w-[400px] text-sm leading-7 text-neutral-500">
                        Before we recommend campaigns or technology,
                        we understand your business, customers,
                        competitors, and goals.
                      </p>

                    </div>

                  </div>

                  {/* ===========================================
                      ITEM 2
                  =========================================== */}

                  <div className="flex items-start gap-5">

                    <span
                      className="
                        flex
                        w-14
                        shrink-0
                        items-center
                        justify-center
                      "
                    >
                      <img
                        src="/assets/Gifs/goal.gif"
                        alt="We Measure What Matters"
                        className="h-auto w-14 object-contain"
                      />
                    </span>

                    <div>

                      <h6 className="mb-3 text-base font-bold text-black">
                        We Measure What Matters
                      </h6>

                      <p className="max-w-[400px] text-sm leading-7 text-neutral-500">
                        Clicks and impressions are easy to celebrate.
                        Revenue, qualified leads, customer retention,
                        and business growth are what we care about.
                      </p>

                    </div>

                  </div>

                  {/* ===========================================
                      ITEM 3
                  =========================================== */}

                  <div className="flex items-start gap-5">

                    <span
                      className="
                        flex
                        w-14
                        shrink-0
                        items-center
                        justify-center
                      "
                    >
                      <img
                        src="/assets/Gifs/growth.gif"
                        alt="Technology Meets Business Strategy"
                        className="h-auto w-14 object-contain"
                      />
                    </span>

                    <div>

                      <h6 className="mb-3 text-base font-bold text-black">
                        Technology Meets Business Strategy
                      </h6>

                      <p className="max-w-[400px] text-sm leading-7 text-neutral-500">
                        From software development and AI to marketing
                        and automation, we bring everything under one
                        roof. Every part of your business works together
                        instead of in silos.
                      </p>

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default About;