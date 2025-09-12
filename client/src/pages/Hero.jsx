import { useRef } from "react";
import HeroImg from "../assets/images/hero-portrait.png";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

export default function Hero() {
  const container = useRef();

  const words = ['MERN STACK', 'FULL STACK', 'FRONTEND', 'BACKEND']

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { duration: 1, ease: "power3.out" } });
    const masterTl = gsap.timeline({repeat:-1})

    tl.from(".hero-left > *", {
      opacity: 0,
      y: 30,
      stagger: 0.2,
    });

    tl.from(".hero-right", { opacity: 0, x: 50 }, "-=1");

    words.forEach(word => {
      let tl = gsap.timeline({repeat:1, yoyo:true, repeatDelay:1})
      tl.to('.text',{duration:1, text:word})
      masterTl.add(tl)
    })

  }, { scope: container });

  const scrollToSection = () => {
    gsap.to(window, {
      duration: 1,
      scrollTo: { y: "#projects", offsetY: 70 },
      ease: "power2.out",
    });
  };

  return (
    <section
      ref={container}
      id="home"
      className="bg-white dark:bg-[#010314] w-full min-h-screen md:min-h-fit flex flex-col items-center px-6 sm:px-12 md:px-20 xl:px-32 2xl:px-40 py-24 md:py-32 transition-colors duration-300"
    >
      <div className="flex flex-col-reverse lg:flex-row items-center justify-between lg:items-start gap-12 w-full mx-auto mt-10 lg:mt-32">
        <div className="hero-left w-full sm:w-fit flex flex-col items-center  sm:items-start gap-6 relative">
          <h2 className="text-2xl font-extrabold uppercase tracking-widest text-gray-900 dark:text-white font-playfair">
            Hi, I’m Jidnesh
          </h2>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-playfair font-extrabold leading-tight text-gray-900 dark:text-white">
            <span className="text inline-block"></span>
            <br/>DEVELOPER
          </h1>

          <p className="text-gray-700 dark:text-gray-300 text-base sm:text-lg leading-relaxed font-inter max-w-md">
            I build modern, responsive web applications using React, Node.js, and other modern technologies.
            I focus on clean design, smooth user experience, and efficient code.
          </p>

          <div className="flex gap-6 mt-4 flex-col sm:flex-row">
            <a
              href="/JidneshMeher_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="py-3 px-12 border border-gray-900 dark:border-white rounded-xl font-playfair text-sm sm:text-base font-semibold uppercase tracking-wide text-gray-900 dark:text-white hover:bg-gray-900 hover:text-white dark:hover:bg-white dark:hover:text-gray-900 transition-colors"
            >
              Resume
            </a>

            <button
              className="py-3 px-12 border border-blue-600 rounded-xl font-playfair text-sm sm:text-base font-semibold uppercase tracking-wide text-blue-600 hover:bg-blue-600 hover:text-white transition-colors"
              onClick={scrollToSection}
            >
              Projects
            </button>
          </div>

          <div className="flex flex-row space-x-6 mt-4">
            <a
              href="https://github.com/jidneshmeher"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              <FaGithub size={24} />
            </a>
            <a
              href="https://linkedin.com/in/jidneshmeher/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              <FaLinkedin size={24} />
            </a>
            <a
              href="mailto:meherjidnesh89@gmail.com"
              className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              <FaEnvelope size={24} />
            </a>
          </div>
        </div>

        <div className="hero-right shrink">
          <img
            src={HeroImg}
            alt="Portrait of Jidnesh Meher"
            className="w-64 sm:w-96 md:w-[420px]
              rounded-2xl
              bg-gradient-to-tr from-gray-100 via-white to-gray-200
              dark:bg-none dark:bg-slate-300"
          />
        </div>
      </div>
    </section>
  );
}