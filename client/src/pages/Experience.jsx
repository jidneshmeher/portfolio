import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

export default function Experience() {
  const container = useRef();

  useGSAP(() => {
    const sections = container.current.querySelectorAll(".exp-card");
    const heading = container.current.querySelector(".heading");

    gsap.from(heading, {
      opacity: 0,
      y: 50,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: heading,
        start: "top 80%",
        toggleActions: "play none none none",
      },
    });

    sections.forEach((card, i) => {
      const left = card.querySelector(".exp-left");
      const right = card.querySelector(".exp-right");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: card,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });

      tl.from(left, {
        opacity: 0,
        x: -50,
        duration: 0.8,
        ease: "power3.out",
      });

      tl.from(
        right,
        {
          opacity: 0,
          x: 50,
          duration: 0.8,
          ease: "power3.out",
        },
        "-=0.4"
      );
    });
  }, { scope: container });

  const experiences = [
    {
      role: "Jr. Full Stack Trainee Intern",
      company: "Solution Cone (On-Site)",
      duration: "December 2025 — July 2026",
      highlights: [
        "Developed full-stack application features using Next.js, Node.js, Express, and SQL/NoSQL databases.",
        "Designed and implemented REST APIs, handled authentication workflows, and optimized backend operations for production applications.",
        "Collaborated with the development team on feature implementation, debugging, database updates, and API integration.",
      ],
    },
    {
      role: "JavaScript Developer Intern",
      company: "Mira Advanced Engineering (Remote)",
      duration: "June 2023 — July 2023",
      highlights: [
        "Developed the frontend and backend for 3+ projects using React, Express.js, and MySQL, gaining hands-on experience in full-stack web development.",
        "Created and deployed multiple websites with robust validation mechanisms, ensuring seamless functionality, smooth performance, and an enhanced user experience across devices.",
        "Demonstrated strong problem-solving, planning, productivity, and self-management skills by independently completing all assigned projects within the given timelines.",
      ],
    },
  ];

  return (
    <section
      ref={container}
      id="experience"
      className="bg-white dark:bg-[#010314] w-full min-h-fit md:min-h-[70vh] flex flex-col items-center px-6 sm:px-12 md:px-20 xl:px-32 2xl:px-40 py-12 transition-colors"
    >
      <h1 className="heading text-gray-900 dark:text-white text-center font-playfair font-bold text-4xl sm:text-5xl md:text-6xl mb-12 transition-colors">
        EXPERIENCE
      </h1>

      <div className="flex flex-col space-y-16 w-full mt-10">
        {experiences.map((exp, idx) => (
          <div
            key={idx}
            className="exp-card flex flex-col md:flex-row md:space-x-16 space-y-8 md:space-y-0"
          >
            <div className="exp-left md:w-1/3 relative flex">
              <div className="absolute left-0 top-2 bottom-0 w-0.5 bg-gray-900 dark:bg-white transition-colors"></div>
              <div className="absolute left-[-5px] top-2 w-3 h-3 bg-gray-900 dark:bg-white rounded-full transition-colors"></div>
              <div className="pl-8">
                <div className="font-playfair font-semibold text-xl sm:text-2xl mb-2 text-gray-900 dark:text-white transition-colors">
                  {exp.role}
                </div>
                <div className="italic text-base sm:text-lg mb-4 text-gray-700 dark:text-gray-300 transition-colors">
                  {exp.company}
                </div>
                <div className="text-base sm:text-lg text-gray-800 dark:text-gray-200 transition-colors">
                  {exp.duration}
                </div>
              </div>
            </div>

            <div className="exp-right md:w-2/3 text-base sm:text-lg leading-relaxed space-y-5 text-gray-700 dark:text-gray-300 font-inter transition-colors">
              {exp.highlights.map((point, pIdx) => (
                <p key={pIdx}>{point}</p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}