import { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { FaSun, FaMoon } from "react-icons/fa";
import { HiOutlineBars3 } from "react-icons/hi2";
import { RxCross2 } from "react-icons/rx";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState("dark");
  const [activeSection, setActiveSection] = useState("home");
  const navRef = useRef();

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  const scrollToSection = (id) => {
    const element = document.querySelector(id);
    if (element) {
      gsap.to(window, {
        duration: 1,
        scrollTo: { y: element, offsetY: 70 },
        ease: "power2.out",
      });
    }
    setIsOpen(false);
  };

  useGSAP(
    () => {
      gsap.from(navRef.current, {
        y: -100,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });
    },
    { scope: navRef }
  );

  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.6 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => sections.forEach((sec) => observer.unobserve(sec));
  }, []);

  return (
    <nav
      ref={navRef}
      className="bg-[#f7f2f5] dark:bg-[#010314] w-full fixed top-0 z-50 shadow-md transition-colors dark:border-b border-gray-900"
    >
      <div className="flex justify-between items-center px-6 sm:px-12 md:px-20 xl:px-32 2xl:px-40 py-6">
        <button
          className="text-gray-900 dark:text-white font-playfair font-bold text-2xl"
          onClick={() => scrollToSection("#home")}
        >
          Jidnesh Meher
        </button>

        <ul className="hidden text-base lg:flex space-x-8 font-inter text-gray-600 dark:text-gray-300">
          {navLinks.map((link, idx) => (
            <li key={idx}>
              <button
                onClick={() => scrollToSection(link.href)}
                className={`relative group transition-colors ${
                  activeSection === link.href.substring(1)
                    ? "text-black dark:text-white font-semibold"
                    : "hover:text-black dark:hover:text-white"
                }`}
              >
                {link.name}
                <span
                  className={`absolute left-0 -bottom-1 h-[2px] bg-current transition-all duration-300 
                    ${
                      activeSection === link.href.substring(1)
                        ? "w-full"
                        : "w-0 group-hover:w-full"
                    }`}
                ></span>
              </button>
            </li>
          ))}
          <button
            onClick={toggleTheme}
            className="ml-6 text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors"
          >
            {theme === "dark" ? <FaSun size={20} /> : <FaMoon size={20} />}
          </button>
        </ul>

        <div className="lg:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-600 dark:text-gray-300 focus:outline-none"
          >
            {isOpen ? (
              <RxCross2 size={25}/>
            ) : (
              <HiOutlineBars3 size={25}/>
            )}
          </button>
          <button
            onClick={toggleTheme}
            className="ml-6 text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors"
          >
            {theme === "dark" ? <FaSun size={20} /> : <FaMoon size={20} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <ul className="lg:hidden bg-[#f7f2f5] dark:bg-[#010314] px-6 sm:px-12 md:px-20 text-gray-700 dark:text-gray-300 font-inter flex flex-col space-y-4 py-6">
          {navLinks.map((link, idx) => (
            <li key={idx}>
              <button
                onClick={() => scrollToSection(link.href)}
                className={`relative group w-fit transition-colors ${
                  activeSection === link.href.substring(1)
                    ? "text-black dark:text-white font-semibold"
                    : "hover:text-black dark:hover:text-white"
                }`}
              >
                {link.name}
                <span
                  className={`absolute left-0 -bottom-1 h-[2px] bg-current transition-all duration-300 
                    ${
                      activeSection === link.href.substring(1)
                        ? "w-full"
                        : "w-0 group-hover:w-full"
                    }`}
                ></span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}