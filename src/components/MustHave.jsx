import React from "react";

const services = [
  {
    number: "1.",
    title: "Strong Brand Identity",
    description:
      "Your brand is what people remember after they leave your website. A consistent logo and identity builds trust from the very first click.",
  },
  {
    number: "2.",
    title: "High-Performing Website",
    description:
      "A website should be fast, mobile-friendly, and easy to navigate. Great design means nothing if visitors don't take action.",
  },
  {
    number: "3.",
    title: "Search Engine Visibility",
    description:
      "Your ideal customers should be able to find you on Google. SEO helps your website attract traffic long after it's launched.",
  },
  {
    number: "4.",
    title: "Lead Generation System",
    description:
      "Every website needs a clear way to capture enquiries. Forms, CTAs, and landing pages turn visitors into potential customers.",
  },
  {
    number: "5.",
    title: "Social Media Presence",
    description:
      "Customers often check your social channels before making a decision. Active profiles strengthen credibility and extend your reach.",
  },
  {
    number: "6.",
    title: "LinkedIn Personal Brand",
    description:
      "For B2B businesses, LinkedIn is your digital reputation. A strong presence builds authority and creates valuable business opportunities.",
  },
  {
    number: "7.",
    title: "Professional Visuals",
    description:
      "High-quality photos and videos make your business feel more credible. Strong visuals communicate your story faster than words.",
  },
];

function MustHave() {
  return (
    <section className="relative overflow-hidden bg-[#081a4b] px-6 py-[60px] text-white">
      
      <div className="mx-auto max-w-[1320px] pb-4">

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">

          {/* =====================================================
              LEFT SIDE
          ===================================================== */}

          <div className="flex flex-col">

            <h2
              className="
                mb-6
                text-4xl
                font-semibold
                leading-[1.04]
                tracking-tight
                text-white
                sm:text-5xl
              "
            >
              Must-Haves to Grow
              <br />
              Your Business
            </h2>

            <p
              className="
                mb-8
                max-w-[650px]
                text-lg
                leading-8
                text-neutral-300
              "
            >
              A beautiful website is only one piece of the puzzle.
              Businesses that generate consistent leads and sales combine
              branding, technology, marketing, and optimization into one
              growth system.
            </p>

            {/* =================================================
                IMAGE
            ================================================= */}

            <img
              src="https://images.unsplash.com/photo-1556761175-b413da4baf72"
              alt="Business growth team"
              className="
                h-[300px]
                w-full
                flex-grow
                rounded-xl
                object-cover
              "
            />

          </div>


          {/* =====================================================
              RIGHT SIDE - SERVICES
          ================================================= */}

          <div className="w-full">

            <div className="flex flex-col">

              {services.map((service) => (
                <div
                  key={service.number}
                  className="
                    group
                    flex
                    cursor-pointer
                    flex-wrap
                    border-b
                    border-white/20
                    py-6
                  "
                >

                  {/* =================================================
                      TOP ROW
                  ================================================= */}

                  <div className="flex w-full items-center justify-between">

                    {/* LEFT */}

                    <div className="flex items-center gap-4">

                      <span
                        className="
                          text-xl
                          font-bold
                          text-white
                        "
                      >
                        {service.number}
                      </span>

                      <span
                        className="
                          text-lg
                          font-semibold
                          text-white
                          transition-colors
                          duration-300
                          group-hover:text-[#7da7ff]
                        "
                      >
                        {service.title}
                      </span>

                    </div>

                    {/* ARROW */}

                    <span
                      className="
                        text-2xl
                        text-white
                        transition
                        duration-300
                        group-hover:-translate-y-1
                        group-hover:translate-x-1
                      "
                    >
                      ↗
                    </span>

                  </div>


                  {/* =================================================
                      DESCRIPTION

                      Original:
                      max-height: 0
                      opacity: 0

                      Hover:
                      max-height: 150px
                      opacity: 1
                  ================================================= */}

                  <div
                    className="
                      max-h-0
                      w-full
                      overflow-hidden
                      opacity-0
                      transition-all
                      duration-500
                      ease-in-out

                      group-hover:mt-3
                      group-hover:max-h-[150px]
                      group-hover:opacity-100
                    "
                  >

                    <p
                      className="
                        mb-0
                        max-w-[650px]
                        text-sm
                        leading-7
                        text-[#cbd5e1]
                      "
                    >
                      {service.description}
                    </p>

                  </div>

                </div>
              ))}

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default MustHave;