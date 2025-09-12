import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

export default function About() {
  const container = useRef();

  useGSAP(() => {
    const elements = container.current.querySelectorAll(".about-animate");
    
    elements.forEach((el) => {
      gsap.from(el, {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
          toggleActions: "play none none none", 
        },
      });
    });
  }, { scope: container });

  return (
    <section
      ref={container}
      id="about"
      className="bg-white dark:bg-[#010314] min-h-fit lg:min-h-[70vh] w-full flex flex-col items-center px-6 sm:px-12 md:px-20 xl:px-32 2xl:px-40 py-24 md:py-32 transition-colors"
    >
      <h1 className="about-animate text-gray-900 dark:text-white text-center font-playfair font-bold text-4xl sm:text-5xl md:text-6xl mb-12 transition-colors">
        ABOUT ME
      </h1>

      <div className="max-w-6xl text-center flex flex-col gap-6">
        <p className="about-animate text-gray-700 dark:text-gray-300 text-base sm:text-lg leading-relaxed font-inter transition-colors">
          I’m Jidnesh Meher, a passionate Full Stack Developer specializing in the MERN stack (MongoDB, Express, React, Node.js). 
          I love building modern web applications that are not only functional but also visually appealing and user-friendly.
        </p>

        <p className="about-animate text-gray-700 dark:text-gray-300 text-base sm:text-lg leading-relaxed font-inter transition-colors">
          Over the past few years, I’ve worked on projects ranging from e-commerce platforms to real-time feedback systems. 
          My focus has always been on writing clean, maintainable code, optimizing performance, and delivering scalable solutions.
        </p>

        <p className="about-animate text-gray-700 dark:text-gray-300 text-base sm:text-lg leading-relaxed font-inter transition-colors">
          I thrive in collaborative environments where I can contribute my technical expertise and creativity to solve complex problems. 
          I focus on writing efficient code, optimizing user experiences, and continuously improving my skills to deliver impactful solutions.
        </p>
      </div>
    </section>
  );
}
