export default function Footer() {
  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <footer className="bg-[#f7f2f5] dark:bg-[#010314] text-gray-800 dark:text-gray-300 border-t border-gray-200 dark:border-gray-800 py-16 transition-colors">
      <div className="mx-auto px-6 sm:px-12 md:px-20 xl:px-32 2xl:px-40 flex flex-col lg:flex-row justify-between items-center gap-8">

        <p className="text-base font-inter text-gray-600 dark:text-gray-400 text-center md:text-left transition-colors">
          &copy; {new Date().getFullYear()} Jidnesh Meher. All Rights Reserved.
        </p>

        <ul className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-8 font-inter text-gray-800 dark:text-gray-300 text-base text-center transition-colors">
          {navLinks.map((link, idx) => (
            <li key={idx}>
              <a
                href={link.href}
                className="hover:text-blue-600 dark:hover:text-white transition-colors"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex flex-row space-x-8 mt-4 md:mt-0 justify-center">
          <a
            href="mailto:meherjidnesh89@gmail.com"
            className="hover:text-blue-600 dark:hover:text-white transition-colors text-base sm:text-lg"
          >
            Email
          </a>
          <a
            href="https://linkedin.com/in/jidneshmeher/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-600 dark:hover:text-white transition-colors text-base sm:text-lg"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/jidneshmeher"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-600 dark:hover:text-white transition-colors text-base sm:text-lg"
          >
            GitHub
          </a>
        </div>

      </div>
    </footer>
  );
}
