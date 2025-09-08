import { useState } from "react";
import { FaReact, FaNodeJs, FaGithub, FaAws } from "react-icons/fa";
import {
  SiTailwindcss,
  SiMongodb,
  SiExpress,
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiMysql,
  SiPostgresql,
  SiTypescript,
  SiBootstrap,
  SiRedux,
  SiFirebase,
  SiPostman,
  SiFigma,
} from "react-icons/si";

const skillsData = {
  Frontend: [
    { name: "HTML5", icon: <SiHtml5 className="text-orange-500" /> },
    { name: "CSS3", icon: <SiCss3 className="text-blue-400" /> },
    { name: "JavaScript", icon: <SiJavascript className="text-yellow-400" /> },
    { name: "TypeScript", icon: <SiTypescript className="text-blue-500" /> },
    { name: "Tailwind", icon: <SiTailwindcss className="text-cyan-400" /> },
    { name: "Bootstrap", icon: <SiBootstrap className="text-purple-500" /> },
    { name: "React.js", icon: <FaReact className="text-sky-400" /> },
    { name: "Redux", icon: <SiRedux className="text-purple-600" /> },
  ],
  Backend: [
    { name: "Node.js", icon: <FaNodeJs className="text-green-500" /> },
    { name: "Express.js", icon: <SiExpress className="text-gray-300" /> },
  ],
  Databases: [
    { name: "MySQL", icon: <SiMysql className="text-blue-500" /> },
    { name: "MongoDB", icon: <SiMongodb className="text-green-400" /> },
    { name: "PostgreSQL", icon: <SiPostgresql className="text-sky-600" /> },
  ],
  Others: [
    { name: "Git", icon: <FaGithub className="text-orange-500" /> },
    { name: "GitHub", icon: <FaGithub className="text-white" /> },
    { name: "AWS", icon: <FaAws className="text-orange-400" /> },
    { name: "Firebase", icon: <SiFirebase className="text-yellow-400" /> },
    { name: "Postman", icon: <SiPostman className="text-orange-400" /> },
    { name: "Figma", icon: <SiFigma className="text-pink-500" /> },
  ],
};

const allSkills = Object.entries(skillsData).flatMap(([category, skills]) =>
  skills.map((skill) => ({ ...skill, category }))
);

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState(null);

  return (
    <section className="bg-gray-900 w-full min-h-[90vh] flex flex-col items-center px-6 sm:px-12 md:px-20 xl:px-32 2xl:px-40 py-12">
      <h1 className="text-white text-center font-playfair font-bold text-4xl sm:text-5xl md:text-6xl mb-12">
        SKILLS
      </h1>

      <div className="flex flex-col lg:flex-row gap-8 w-full mt-10">
        <div className="flex flex-wrap justify-center lg:flex-col gap-4 lg:gap-6 lg:w-1/5">
        <button
          onClick={() => setActiveCategory(null)}
          className={`rounded-xl py-2 px-6 sm:py-3 sm:px-8 font-playfair text-lg sm:text-xl lg:text-2xl font-semibold transition-colors duration-300 ${
            activeCategory === null
              ? "bg-blue-600 text-white"
              : "bg-[#1E293B] text-gray-300 hover:bg-blue-500 hover:text-white"
          }`}
        >
          Overview
        </button>
          {Object.keys(skillsData).map((category) => (
            <button
              key={category}
              onMouseEnter={() => setActiveCategory(category)}
              onMouseLeave={() => setActiveCategory(null)}
              onClick={() => setActiveCategory(category)}
              className={`rounded-xl py-2 px-6 sm:py-3 sm:px-8 font-playfair text-lg sm:text-xl lg:text-2xl font-semibold transition-colors duration-300 ${
                activeCategory === category
                  ? "bg-blue-600 text-white"
                  : "bg-[#1E293B] text-gray-300 hover:bg-blue-500 hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="rounded-2xl p-4 sm:p-6 lg:p-8 flex-1 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 text-gray-300">
          {allSkills.map((skill, idx) => {
            const isHighlighted =
              !activeCategory || skill.category === activeCategory;
            return (
              <div
                key={idx}
                className={`flex items-center gap-2 rounded-lg p-2 sm:p-3 transition border-b-2 ${
                  isHighlighted
                    ? "opacity-100 border-blue-500"
                    : "opacity-15 border-transparent"
                }`}
              >
                <span className="text-lg sm:text-xl">{skill.icon}</span>
                <span
                  className={`font-inter text-sm sm:text-base transition ${
                    isHighlighted ? "font-bold" : "font-medium"
                  }`}
                >
                  {skill.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}