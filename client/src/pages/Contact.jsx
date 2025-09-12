import { useRef, useState } from "react";
import emailjs from "emailjs-com";
import { Toaster, toast } from "react-hot-toast";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const formRef = useRef();
  const sectionRef = useRef();
  const [loading, setLoading] = useState(false);

  useGSAP(
    () => {
      gsap.from(".contact-animate", {
        y: 80,
        opacity: 0,
        duration: 1,
        stagger: 0.3,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });
    },
    { scope: sectionRef }
  );

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(
        () => {
          toast.success(
            "Message sent successfully! I’ll get back to you soon."
          );
          setLoading(false);
          formRef.current.reset();
        },
        (error) => {
          toast.error("Failed to send message. Please try again later.");
          setLoading(false);
        }
      );
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="bg-white dark:bg-[#010314] w-full min-h-[90vh] flex flex-col items-center px-6 sm:px-12 md:px-20 xl:px-32 2xl:px-40 py-12 transition-colors"
    >
      <Toaster position="top-right" />

      <h1 className="contact-animate text-gray-900 dark:text-white text-center font-playfair font-bold text-4xl sm:text-5xl md:text-6xl mb-12 transition-colors">
        CONNECT WITH ME
      </h1>

      <form
        ref={formRef}
        onSubmit={sendEmail}
        className="contact-animate w-full max-w-2xl bg-gray-100 dark:bg-[#111827] rounded-2xl shadow-lg overflow-hidden p-8 space-y-6 hover:scale-[1.02] hover:shadow-blue-500/20 transition-transform duration-300"
      >
        <input
          type="text"
          name="user_name"
          placeholder="Your Name"
          required
          className="w-full p-3 rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 font-inter focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
        />
        <input
          type="email"
          name="user_email"
          placeholder="Your Email"
          required
          className="w-full p-3 rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 font-inter focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
        />
        <textarea
          name="message"
          rows="5"
          placeholder="Your Message"
          required
          className="w-full p-3 rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 font-inter focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
        ></textarea>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-lg bg-blue-600 text-white font-inter font-semibold hover:bg-blue-700 transition-colors flex justify-center items-center"
        >
          {loading ? (
            <svg
              className="animate-spin h-5 w-5 text-white"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v8H4z"
              ></path>
            </svg>
          ) : (
            "Send Message"
          )}
        </button>
      </form>
    </section>
  );
}
