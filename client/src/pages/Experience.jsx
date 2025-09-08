export default function Experience() {
  const experiences = [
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
    <section className="bg-gray-900 w-full min-h-[90vh] flex flex-col items-center px-6 sm:px-12 md:px-20 xl:px-32 2xl:px-40 py-12">
      <h1 className="text-white text-center font-playfair font-bold text-4xl sm:text-5xl md:text-6xl mb-12">
        EXPERIENCE
      </h1>
      <div className="flex flex-col space-y-16 w-full mt-10">
        {experiences.map((exp, idx) => (
          <div
            key={idx}
            className="flex flex-col md:flex-row md:space-x-16 space-y-8 md:space-y-0"
          >
            <div className="md:w-1/3 relative flex">
              <div className="absolute left-0 top-2 bottom-0 w-0.5 bg-white"></div>
              <div className="absolute left-[-5px] top-2 w-3 h-3 bg-white rounded-full"></div>
              <div className="pl-8">
                <div className="font-playfair text-white font-semibold text-xl sm:text-2xl mb-2">
                  {exp.role}
                </div>
                <div className="italic text-base sm:text-lg mb-4 text-white">
                  {exp.company}
                </div>
                <div className="text-base sm:text-lg text-white">{exp.duration}</div>
              </div>
            </div>
            <div className="md:w-2/3 text-base sm:text-lg leading-relaxed space-y-5 text-gray-300 font-inter">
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