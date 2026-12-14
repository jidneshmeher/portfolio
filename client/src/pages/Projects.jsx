import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import ShopEaseImg from "../assets/images/shopease.webp";
import FeedbackHubImg from "../assets/images/feedbackhub.webp";
import ClockCraftImg from "../assets/images/clockcraft.webp";
import MarkitImg from "../assets/images/markit.webp";

export default function Projects() {
  const container = useRef();

  useGSAP(() => {
    gsap.from(".heading", {
      opacity: 0,
      y: 50,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: container.current,
        start: "top 80%",
        toggleActions: "play none none none",
      },
    });

    gsap.from(".project-card", {
      y: 60,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      scrollTrigger: {
        trigger: container.current,
        start: "top 60%",
      },
    });
  }, { scope: container });

  const projects = [
    {
      title: "Markit",
      description:
        "Full-stack bookmark manager with secure authentication, bookmark collections, search, favorites, archive, and trash management with recovery options.",
      techStack: "Next.js, TypeScript, MongoDB, Auth.js",
      liveLink: "https://markit-nine-eta.vercel.app/",
      codeLink: "https://github.com/jidneshmeher/markit",
      image: MarkitImg,
    },
    {
      title: "ShopEase",
      description:
        "Full-stack e-commerce platform with 30+ products, shopping cart, secure checkout, dynamic filtering, and order confirmation emails.",
      techStack: "React.js, Express.js, MongoDB, Razorpay",
      liveLink: "https://shopease-frontend-umber.vercel.app/",
      codeLink: "https://github.com/jidneshmeher/ShopEase",
      image: ShopEaseImg,
    },
    {
      title: "FeedbackHub",
      description:
        "Feedback system with user/admin roles, real-time data handling, moderation, and role-based access control for secure management.",
      techStack: "React.js, Express.js, PostgreSQL",
      liveLink: "https://feedback-hub-beta.vercel.app/",
      codeLink: "https://github.com/jidneshmeher/FeedbackHub",
      image: FeedbackHubImg,
    },
    {
      title: "ClockCraft",
      description:
        "Web app featuring stopwatch, world clock, timer, and alarm with third-party API integration for accurate time across 50+ time zones.",
      techStack: "React.js, Express.js, RESTful APIs",
      liveLink: "https://clock-craft-frontend.vercel.app/",
      codeLink: "https://github.com/jidneshmeher/ClockCraft",
      image: ClockCraftImg,
    },
  ];

  return (
    <section
      id="projects"
      ref={container}
      className="bg-white dark:bg-[#010314] w-full min-h-fit md:min-h-[90vh] flex flex-col items-center px-6 sm:px-12 md:px-20 xl:px-32 2xl:px-40 py-12 transition-colors"
    >
      <h1 className="heading text-gray-900 dark:text-white text-center font-playfair font-bold text-4xl sm:text-5xl md:text-6xl mb-12 transition-colors">
        PROJECTS
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 w-full mt-10">
        {projects.map((project, idx) => (
          <article
            key={idx}
            className="project-card bg-gray-100 dark:bg-[#111827] rounded-2xl shadow-lg overflow-hidden flex flex-col transition-colors"
            onMouseEnter={(e) => {
              gsap.to(e.currentTarget, {
                scale: 1.05,
                duration: 0.4,
                ease: "power3.out",
              });
            }}
            onMouseLeave={(e) => {
              gsap.to(e.currentTarget, {
                scale: 1,
                boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                duration: 0.4,
                ease: "power3.out",
              });
            }}
          >
            <div className="aspect-[16/9] w-full">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover rounded-t-2xl"
              />
            </div>
            <div className="p-5 flex flex-col flex-grow">
              <h2 className="font-playfair text-gray-900 dark:text-white font-semibold text-xl sm:text-2xl mb-2 transition-colors">
                {project.title}
              </h2>
              <p className="text-gray-700 dark:text-gray-300 text-sm sm:text-base mb-4 leading-relaxed flex-grow font-inter transition-colors">
                {project.description}
              </p>
              <p className="text-sm sm:text-base font-semibold mb-4 text-gray-800 dark:text-gray-200 font-inter transition-colors">
                <span className="text-blue-600 pr-1">Tech Stack: </span>
                {project.techStack}
              </p>
              <div className="flex justify-between text-sm sm:text-base text-blue-600 font-inter">
                <a
                  href={project.liveLink}
                  className="flex items-center space-x-1 hover:text-blue-600 hover:underline transition"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Live Preview</span>
                </a>
                <a
                  href={project.codeLink}
                  className="flex items-center space-x-1 hover:text-blue-600 hover:underline transition"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>View Code</span>
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
