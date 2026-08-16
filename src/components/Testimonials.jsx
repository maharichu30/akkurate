import React, { useRef, useState } from "react";

const testimonials = [
  {
    initials: "KH",
    color: "text-pink-400",
    text: (
      <>
        Easy to use and learn by anyone, no proper training is required to
        adapt to Sapaad in your business. That's the nature of the
        application. We can access all the reports required to analyze and
        forecast sales. Overall, it's pretty good.{" "}
        <strong>We are very happy with it.</strong>
      </>
    ),
    name: "Khaja",
  },
  {
    initials: "ZO",
    color: "text-fuchsia-400",
    text: (
      <>
        Sapaad is an excellent POS system that streamlines restaurant
        operations effortlessly.{" "}
        <strong>
          Its user-friendly interface makes managing orders, inventory, and
          sales a breeze.
        </strong>{" "}
        The integration with delivery platforms is seamless. Overall, Sapaad
        is a reliable and efficient solution.
      </>
    ),
    name: "Zoltan B",
  },
  {
    initials: "OE",
    color: "text-purple-400",
    text: (
      <>
        Sapaad is a very straightforward system, it's easy to use.
      </>
    ),
    name: "Oelbert H",
  },
  {
    initials: "SU",
    color: "text-blue-500",
    text: (
      <>
        One word... Sapaad is amazing! Seamless integration and perfect
        customer support.
      </>
    ),
    name: "Suhayb",
  },
];

const tabs = [
  "Ease of use",
  "All-in-One",
  "Scalability",
  "Customer Support",
];

export default function Testimonials() {
  const [activeTab, setActiveTab] = useState("Ease of use");

  const scrollContainerRef = useRef(null);

  const scrollTestimonials = (direction) => {
    if (!scrollContainerRef.current) return;

    scrollContainerRef.current.scrollBy({
      left: direction === "next" ? 300 : -300,
      behavior: "smooth",
    });
  };

  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-[1400px] mx-auto">

        {/* =====================================
            TOP ROW
        ====================================== */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 mb-6 lg:mb-10">

          {/* Title */}
          <div className="w-full lg:w-5/12">
            <h2
              className="
                text-black
                font-bold
                m-0
                text-[2.75rem]
                tracking-[-1px]
                leading-[1.1]
              "
            >
              Trusted as the
              <br className="hidden sm:block" /> #1 POS worldwide
            </h2>
          </div>

          {/* Ratings */}
          <div className="w-full lg:w-7/12 flex lg:justify-end mt-3 lg:mt-0">

            <div className="flex items-center flex-wrap gap-5">

              {/* Trustpilot */}
              <div className="flex items-center gap-2">
                <img
                  src="/assets/images/icons/trustpilot-star.svg"
                  alt="Trustpilot"
                  className="w-[22px]"
                />

                <span className="text-black font-bold text-xl">
                  Trustpilot
                </span>

                <span className="font-bold text-xl ml-1">
                  4.8
                </span>

                <span className="text-amber-500 text-[1.1rem]">
                  ★
                </span>
              </div>

              {/* Divider */}
              <div className="hidden sm:block w-px h-[26px] bg-gray-300 mx-1" />

              {/* Capterra */}
              <div className="flex items-center gap-2">
                <span className="font-bold text-xl flex items-center text-blue-600">
                  <span className="mr-1">✈</span>
                  Capterra
                </span>

                <span className="font-bold text-xl ml-1">
                  4.3
                </span>

                <span className="text-amber-500 text-[1.1rem]">
                  ★
                </span>
              </div>

              {/* Divider */}
              <div className="hidden sm:block w-px h-[26px] bg-gray-300 mx-1" />

              {/* Google */}
              <div className="flex items-center gap-2">
                <span className="font-bold text-xl">
                  <span className="text-blue-600">G</span>
                  <span className="text-red-500">o</span>
                  <span className="text-yellow-500">o</span>
                  <span className="text-blue-600">g</span>
                  <span className="text-green-500">l</span>
                  <span className="text-red-500">e</span>
                </span>

                <span className="font-bold text-xl ml-1">
                  4.9
                </span>

                <span className="text-amber-500 text-[1.1rem]">
                  ★
                </span>
              </div>

            </div>
          </div>
        </div>

        {/* =====================================
            MAIN CONTENT
        ====================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">

          {/* =====================================
              LEFT VIDEO CARD
          ====================================== */}
          <div className="lg:col-span-4">

            <div
              className="
                relative
                overflow-hidden
                rounded-[20px]
                h-[530px]
                bg-black
              "
            >

              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800"
                alt="Customer testimonial"
                className="
                  w-full
                  h-full
                  object-cover
                  opacity-90
                "
              />

              {/* Play Button */}
              <button
                type="button"
                className="
                  absolute
                  top-1/2
                  left-1/2
                  -translate-x-1/2
                  -translate-y-1/2
                  w-[54px]
                  h-[54px]
                  rounded-full
                  bg-black/60
                  backdrop-blur-sm
                  flex
                  items-center
                  justify-center
                  text-white
                  hover:scale-110
                  transition
                "
              >
                <span className="text-xl ml-[3px]">
                  ▶
                </span>
              </button>

              {/* Bottom Overlay */}
              <div
                className="
                  absolute
                  bottom-0
                  left-0
                  w-full
                  p-4
                  flex
                  items-center
                  gap-3
                  bg-gradient-to-t
                  from-black/85
                  to-transparent
                "
              >

                {/* Logo */}
                <div
                  className="
                    bg-white
                    rounded-full
                    flex
                    justify-center
                    items-center
                    w-11
                    h-11
                    shrink-0
                  "
                >
                  <span
                    className="
                      text-blue-600
                      font-bold
                      text-xs
                      italic
                      font-serif
                    "
                  >
                    Sumo
                  </span>
                </div>

                {/* Person */}
                <div>
                  <h5 className="text-white mb-0 font-bold text-base tracking-[0.3px]">
                    Julianne Holt-Kailihiwa
                  </h5>

                  <p className="mb-0 text-xs text-gray-400">
                    CEO, Sumo Sushi & Bento
                  </p>
                </div>

              </div>
            </div>
          </div>

          {/* =====================================
              RIGHT CONTENT
          ====================================== */}
          <div className="lg:col-span-8 lg:pl-4">

            {/* Tabs + Navigation */}
            <div
              className="
                flex
                items-center
                justify-between
                mb-4
                flex-wrap
                gap-3
              "
            >

              {/* Tabs */}
              <div className="flex flex-wrap gap-2">

                {tabs.map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`
                      px-4
                      py-2
                      rounded-full
                      text-sm
                      font-medium
                      transition-all
                      ${
                        activeTab === tab
                          ? "bg-black text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }
                    `}
                  >
                    {tab}
                  </button>
                ))}

              </div>

              {/* Arrows */}
              <div className="flex gap-2">

                {/* Previous */}
                <button
                  type="button"
                  onClick={() => scrollTestimonials("prev")}
                  className="
                    bg-white
                    rounded-full
                    w-[42px]
                    h-[42px]
                    flex
                    justify-center
                    items-center
                    text-gray-600
                    border
                    border-gray-200
                    shadow-sm
                    hover:bg-gray-100
                    transition-all
                    cursor-pointer
                  "
                >
                  ←
                </button>

                {/* Next */}
                <button
                  type="button"
                  onClick={() => scrollTestimonials("next")}
                  className="
                    bg-white
                    rounded-full
                    w-[42px]
                    h-[42px]
                    flex
                    justify-center
                    items-center
                    text-gray-800
                    border
                    border-gray-200
                    shadow-sm
                    hover:bg-gray-100
                    transition-all
                    cursor-pointer
                  "
                >
                  →
                </button>

              </div>
            </div>

            {/* =====================================
                TESTIMONIAL CARDS
            ====================================== */}
            <div
              ref={scrollContainerRef}
              className="
                flex
                gap-5
                overflow-x-auto
                pt-[35px]
                pb-[15px]
                scroll-smooth
                snap-x
                snap-mandatory
                [scrollbar-width:none]
                [&::-webkit-scrollbar]:hidden
              "
            >

              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.name}
                  className="
                    relative
                    flex
                    flex-col
                    shrink-0
                    snap-start
                    w-[280px]
                    sm:w-[310px]
                    min-h-[250px]
                    bg-white
                    border
                    border-gray-200
                    rounded-2xl
                    p-6
                    pt-10
                    shadow-sm
                    hover:shadow-md
                    transition
                  "
                >

                  {/* Avatar */}
                  <div
                    className="
                      absolute
                      left-1/2
                      -translate-x-1/2
                      -top-7
                      w-14
                      h-14
                      rounded-full
                      bg-white
                      border-4
                      border-gray-300
                      flex
                      justify-center
                      items-center
                      font-bold
                      text-lg
                    "
                  >
                    <span className={testimonial.color}>
                      {testimonial.initials}
                    </span>
                  </div>

                  {/* Review */}
                  <p
                    className="
                      text-gray-800
                      font-normal
                      mb-4
                      text-[14.5px]
                      leading-[1.6]
                      grow
                    "
                  >
                    {testimonial.text}
                  </p>

                  {/* Name */}
                  <h6 className="font-bold text-black mb-0 text-[15px]">
                    {testimonial.name}
                  </h6>

                </div>
              ))}

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}