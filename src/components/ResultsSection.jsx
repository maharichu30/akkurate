import React from "react";

const results = [
  {
    value: "3X – 5X",
    description: "Average ROAS Across Campaigns",
    type: "center",
    dark: true,
    width: "max-w-[388px]",
  },
  {
    value: "40%",
    description: "Reduction in Customer Acquisition Cost",
    type: "row",
    dark: true,
    width: "max-w-[514px]",
    arrow: true,
  },
  {
    value: "2x",
    description: "Increase in Qualified Leads Within 90 Days",
    type: "row",
    dark: false,
    width: "max-w-[388px]",
  },
  {
    value: "60%",
    description: "Faster Funnel Conversions",
    type: "row",
    dark: false,
    width: "max-w-[490px]",
  },
  {
    value: "25%",
    description: "Improvement in Retention Metrics",
    type: "center",
    dark: true,
    width: "max-w-[288px]",
  },
  {
    value: "100%",
    description: "Transparent Performance Reporting clients",
    type: "row",
    dark: false,
    width: "max-w-[514px]",
  },
];

function ResultsSection() {
  return (
    <section className="bg-white pb-20 pt-[60px]">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">

        {/* ==========================================
            HEADING
        ========================================== */}

        <h3
          className="
            mb-14
            text-center
            text-3xl
            font-light
            leading-[1.04]
            tracking-tight
            text-[#081a4b]
            sm:text-4xl
            lg:text-5xl
          "
        >
          <span className="mr-2 inline-block">
            Accurate
          </span>

          <span className="mr-2 inline-block font-semibold">
            Results
          </span>

          <span className="inline-block">
            That Compound
          </span>
        </h3>


        {/* ==========================================
            RESULTS GRID
        ========================================== */}

        <div
          className="
            flex
            w-full
            flex-wrap
            justify-center
            gap-4
          "
        >

          {results.map((result, index) => (

            <div
              key={index}
              className={`
                group
                flex
                w-full
                ${result.width}
                min-h-[184px]
                items-center
                justify-center
                rounded-[100px]
                px-10
                py-6

                transition-all
                duration-500
                ease-[cubic-bezier(0.16,1,0.3,1)]

                hover:-translate-y-1.5

                ${
                  result.dark
                    ? "bg-[#1351D8] text-white shadow-[0_10px_30px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_40px_rgba(19,81,216,0.22)]"
                    : "border border-[#e8eaf0] bg-white text-[#1351D8] shadow-[0_10px_30px_rgba(15,23,42,0.04)] hover:border-[#1351D8] hover:shadow-[0_20px_40px_rgba(15,23,42,0.08)]"
                }

                ${
                  result.type === "center"
                    ? "flex-col gap-2 text-center"
                    : "flex-row gap-6 text-left"
                }

                max-[768px]:flex-col
                max-[768px]:gap-3
                max-[768px]:rounded-[50px]
                max-[768px]:px-6
              `}
            >

              {/* ======================================
                  VALUE
              ====================================== */}

              <h3
                className={`
                  m-0
                  whitespace-nowrap
                  text-4xl
                  font-medium
                  leading-none
                  sm:text-5xl
                  ${
                    result.dark
                      ? "text-white"
                      : "text-[#1351D8]"
                  }
                `}
              >

                {/* GREEN ARROW – only 40% */}
                {result.arrow && (
                  <img
                    src="/assets/images/icons/arrow-up-green.svg"
                    alt=""
                    className="
                      mr-2
                      inline-block
                      h-8
                      w-auto
                      align-middle
                    "
                  />
                )}

                {result.value}

              </h3>


              {/* ======================================
                  DESCRIPTION
              ====================================== */}

              <p
                className={`
                  m-0
                  max-w-[228px]
                  text-sm
                  leading-[1.4]
                  sm:text-base
                  ${
                    result.dark
                      ? "text-white"
                      : "text-[#071a45]"
                  }

                  ${
                    result.type === "row"
                      ? "max-w-[194px]"
                      : "mx-auto"
                  }
                `}
              >
                {result.description}
              </p>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default ResultsSection;