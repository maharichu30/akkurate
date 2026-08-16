import React, { useEffect, useRef } from "react";
import Globe from "globe.gl";

const locations = [
  {
    id: 1,
    city: "Chennai",
    area: "West Tambaram",
    lat: 12.9249,
    lng: 80.1,
    flag: "/assets/images/icons/india.png",
  },
  {
    id: 2,
    city: "Trichy",
    area: "Woraiyur",
    lat: 10.8231,
    lng: 78.693,
    flag: "/assets/images/icons/india.png",
  },
  {
    id: 3,
    city: "Singapore",
    area: "Ang Mo Kio",
    lat: 1.3691,
    lng: 103.8454,
    flag: "/assets/images/icons/singapore.png",
  },
];

const GlobalPresence = () => {
  const globeContainerRef = useRef(null);
  const globeRef = useRef(null);

  // =========================================================
  // INITIALIZE GLOBE
  // =========================================================

  useEffect(() => {
    if (!globeContainerRef.current) return;

    // Prevent duplicate globe
    globeContainerRef.current.innerHTML = "";

    const globe = Globe()(globeContainerRef.current);

    globeRef.current = globe;

    // =========================================================
    // EARTH IMAGE
    // =========================================================

    globe
      .globeImageUrl(
        "https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg"
      )

      // Transparent background
      .backgroundColor("rgba(0,0,0,0)")

      // Globe size
      .width(500)
      .height(500)

      // Initial camera
      .pointOfView(
        {
          lat: 10,
          lng: 90,
          altitude: 2,
        },
        0
      )

      // =======================================================
      // LOCATION MARKERS
      // =======================================================

      .htmlElementsData(locations)

      .htmlElement((location) => {
        const marker = document.createElement("div");

        marker.className = `
          -translate-x-1/2
          -translate-y-full
          cursor-pointer
        `;

        const image = document.createElement("img");

        image.src = "/assets/images/icons/location.png";
        image.alt = location.city;

        image.className = `
          block
          h-[20px]
          w-[20px]
          object-contain
          drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]
          transition-transform
          duration-300
          hover:scale-125
        `;

        image.title = `${location.city} - ${location.area}`;

        marker.appendChild(image);

        return marker;
      });

    // =========================================================
    // CONTROLS
    // =========================================================

    const controls = globe.controls();

    // Auto rotate
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.6;

    // Disable zoom
    controls.enableZoom = false;

    // Disable pan
    controls.enablePan = false;

    // Allow rotation
    controls.enableRotate = true;

    // =========================================================
    // CLEANUP
    // =========================================================

    return () => {
      if (globeContainerRef.current) {
        globeContainerRef.current.innerHTML = "";
      }

      globeRef.current = null;
    };
  }, []);

  // =========================================================
  // GO TO LOCATION
  // =========================================================

  const goToLocation = (lat, lng) => {
    if (!globeRef.current) return;

    globeRef.current.pointOfView(
      {
        lat,
        lng,
        altitude: 1.8,
      },
      1500
    );
  };

  // =========================================================
  // TALK BUTTON
  // =========================================================

  const handleTalkToUs = () => {
    console.log("Talk to us clicked");

    // If you have Contact page:
    // window.location.href = "/contact";

    // Or React Router:
    // navigate("/contact");
  };

  return (
    <section
      className="
        relative
        w-full
        overflow-hidden
        bg-gradient-to-br
        from-slate-100
        via-slate-100
        to-slate-200
        pt-16
        lg:pt-20
      "
    >
      {/* =====================================================
          BACKGROUND CIRCLE
      ====================================================== */}

      <div
        className="
          pointer-events-none
          absolute
          -right-[250px]
          -top-[150px]
          h-[700px]
          w-[700px]
          rounded-full
          bg-slate-300/30
        "
      />

      {/* =====================================================
          MAIN CONTAINER
      ====================================================== */}

      <div
        className="
          relative
          z-10
          mx-auto
          flex
          w-full
          max-w-[1400px]
          flex-col
          items-center
          justify-between
          gap-6
          px-5
          sm:px-8
          lg:flex-row
          lg:gap-10
          lg:px-12
        "
      >
        {/* ===================================================
            LEFT CONTENT
        ==================================================== */}

        <div
          className="
            flex
            w-full
            max-w-[650px]
            flex-col
            items-center
            text-center
            lg:w-[50%]
            lg:items-start
            lg:text-left
          "
        >
          {/* Heading */}

          <h1
            className="
              m-0
              text-5xl
              font-extrabold
              leading-[1.08]
              tracking-[-0.04em]
              text-slate-900
            "
          >
            Trusted to Deliver
            <br />

            Excellence
            <br />

            Across Geographies
          </h1>

          {/* Button */}

          <button
            type="button"
            onClick={handleTalkToUs}
            className="
              mt-8
              inline-flex
              items-center
              justify-center
              gap-2
              rounded-full
              bg-slate-900
              px-7
              py-4
              text-[15px]
              font-bold
              text-white
              shadow-lg
              transition-all
              duration-300
              hover:-translate-y-1
              hover:bg-blue-700
              hover:shadow-xl
              active:scale-95
            "
          >
            Talk to us
            <span className="text-lg">
              ↗
            </span>
          </button>
        </div>

        {/* ===================================================
            RIGHT GLOBE
        ==================================================== */}

        <div
          className="
            relative
            flex
            w-full
            items-center
            justify-center
            lg:w-[50%]
          "
        >
          {/* Globe container */}

          <div
            ref={globeContainerRef}
            className="
              flex
              h-[380px]
              w-[380px]
              items-center
              justify-center
              sm:h-[430px]
              sm:w-[430px]
              lg:h-[500px]
              lg:w-[500px]
            "
          />
        </div>
      </div>

      {/* =====================================================
          LOCATION BAR
      ====================================================== */}

      <div
        className="
          relative
          z-20
          mx-auto
          mt-5
          w-full
          max-w-[1400px]
          border-t
          border-slate-300
          px-5
          sm:px-8
          lg:px-12
        "
      >
        <div
          className="
            grid
            grid-cols-1
            md:grid-cols-3
          "
        >
          {locations.map((location, index) => (
            <button
              key={location.id}
              type="button"
              onClick={() =>
                goToLocation(location.lat, location.lng)
              }
              className={`
                group
                flex
                items-center
                justify-center
                gap-3
                border-slate-300
                px-4
                py-5
                text-left
                transition-all
                duration-300
                hover:bg-white/60
                md:justify-center
                ${
                  index !== locations.length - 1
                    ? "md:border-r"
                    : ""
                }
              `}
            >
              {/* Flag */}

              <img
                src={location.flag}
                alt={location.city}
                className="
                  h-[22px]
                  w-[30px]
                  shrink-0
                  rounded-sm
                  object-cover
                  shadow-sm
                "
              />

              {/* Text */}

              <div className="flex flex-col">
                <span
                  className="
                    text-[15px]
                    font-medium
                    leading-tight
                    text-slate-900
                  "
                >
                  {location.city}
                </span>

                <span
                  className="
                    mt-1
                    text-[12px]
                    leading-tight
                    text-slate-500
                  "
                >
                  {location.area}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GlobalPresence;