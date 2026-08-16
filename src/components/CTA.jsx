import React from "react";

const CTA = () => {
  return (
    <section className="py-12 md:py-0">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-8 md:flex-row md:items-center">

          {/* =========================================
              LEFT SIDE - MODEL IMAGE
          ========================================= */}
          <div className="hidden w-full md:block md:w-1/2">
            <div className="pr-0 lg:pr-5">
              <div className="relative">

                {/* Model Image */}
                <img
                  src="/assets/images/thumbs/model-img.png"
                  alt="Model"
                  className="h-auto w-full object-contain"
                />

                {/* Arrow Shape */}
                <img
                  src="/assets/images/shapes/arrow-right-curve.png"
                  alt="Arrow shape"
                  className="
                    absolute
                    right-0
                    top-0
                    mt-[160px]
                    w-auto
                    animate-bounce
                  "
                />

              </div>
            </div>
          </div>


          {/* =========================================
              RIGHT SIDE - CTA CONTENT
          ========================================= */}
          <div className="w-full md:w-1/2">
            <div className="w-full pl-0 lg:pl-8">

              {/* Content */}
              <div className="text-center md:text-left">

                {/* Small Heading */}
                <span
                  className="
                    mb-4
                    inline-block
                    text-sm
                    font-bold
                    uppercase
                    tracking-[0.1em]
                    text-blue-600
                  "
                >
                  Ready to Scale?
                </span>

              </div>


              {/* Main Heading */}
              <h2
                className="
                  mb-6
                  text-center
                  text-[clamp(2.8rem,2rem+2.5vw,4.2rem)]
                  font-bold
                  leading-[1.1]
                  tracking-[-0.03em]
                  text-black
                  md:text-left
                "
              >
                <span className="font-normal text-gray-600">
                  Ready to Turn
                </span>

                <br />

                Marketing Into a

                <br />

                Growth Engine?
              </h2>


              {/* Description */}
              <p
                className="
                  mb-8
                  max-w-[480px]
                  text-center
                  text-xl
                  leading-[1.6]
                  text-gray-500
                  md:text-left
                "
              >
                Let’s build a predictable revenue system that scales
                effortlessly with your business.
              </p>


              {/* CTA Button */}
              <div className="flex justify-center md:justify-start">

                <a
                  href="/register"
                  className="
                    group
                    flex
                    w-full
                    max-w-[400px]
                    items-center
                    justify-center
                    gap-3
                    rounded-2xl
                    bg-gradient-to-br
                    from-slate-900
                    to-indigo-950
                    px-9
                    py-4
                    text-[1.15rem]
                    font-bold
                    tracking-[0.02em]
                    text-white
                    shadow-lg
                    transition-all
                    duration-300
                    hover:-translate-y-1
                    hover:shadow-xl
                  "
                >

                  <span>
                    Book a Strategy Call Today
                  </span>

                  {/* Arrow Icon */}
                  <i
                    className="
                      ph-bold
                      ph-arrow-right
                      text-xl
                      transition-transform
                      duration-300
                      group-hover:translate-x-1
                    "
                  />

                </a>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default CTA;