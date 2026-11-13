import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Mail, Github, Linkedin } from "lucide-react";
import { FaXTwitter, FaTelegram } from "react-icons/fa6";

import { handleSmoothScroll } from "@/utils/helpers.utils";

const Hero = () => {
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const [currentWord, setCurrentWord] = useState<number>(0);

  const handleResumeClick = () => {
    window.open('/assets/resume.pdf', '_blank');
  };

  const words = ["Software Engineer", "Cyber Security Engineer", "Web3 Specialist", "OT/ICS Security Expert", "Product-Led Developer"];

  useEffect(() => {
    setIsVisible(true);

    const interval = setInterval(() => {
      setCurrentWord((prev: number) => (prev + 1) % words.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [words.length]);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center relative overflow-hidden bg-gradient-to-br from-slate-100 via-slate-100 to-indigo-100 dark:from-gray-900 dark:via-gray-900 dark:to-indigo-950 pt-[140px] pb-[20px] transition-colors duration-300"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-indigo-400/20 to-purple-400/20 dark:from-indigo-600/30 dark:to-purple-600/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-tr from-blue-400/20 to-cyan-400/20 dark:from-blue-600/30 dark:to-cyan-600/30 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-indigo-300/10 to-purple-300/10 dark:from-indigo-500/20 dark:to-purple-500/20 rounded-full blur-2xl animate-spin-slow"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div
            className={`transform transition-all duration-1000 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
              }`}
          >


            <div className="opacity-0 animate-fade-in-up delay-300">
              <span className="inline-block px-4 py-2 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 dark:from-indigo-500/20 dark:to-purple-500/20 text-indigo-600 dark:text-indigo-300 rounded-full text-sm font-medium mb-6 backdrop-blur-sm border border-indigo-200/50 dark:border-indigo-500/50 dark:shadow-[0_0_15px_rgba(99,102,241,0.3)]">
                👋 Hello, I&rsquo;m Alfred
              </span>
            </div>

            <h1 className="text-[42px] md:text-6xl font-bold text-gray-900 dark:text-white mb-6 leading-tight opacity-0 animate-fade-in-up delay-500">
              <span className="relative inline-block">
                <span
                  key={currentWord}
                  className={`bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent animate-gradient-shift ${words[currentWord] === "Product-Led Developer" ? "text-3xl md:text-5xl" : ""}`}
                >
                  {words[currentWord]}
                </span>
                <span className="absolute -inset-2 bg-gradient-to-r from-indigo-400/20 to-purple-400/20 dark:from-indigo-500/30 dark:to-purple-500/30 blur-lg -z-10 animate-pulse"></span>
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-10 leading-relaxed max-w-lg opacity-0 animate-fade-in-up delay-700">
              I bridge the gap between <span className="text-indigo-600 dark:text-indigo-400 font-semibold">complex code</span>, <span className="text-indigo-600 dark:text-indigo-400 font-semibold">robust cybersecurity</span>, and <span className="text-purple-600 dark:text-purple-400 font-semibold">strategic business goals</span>. As the founder of <span className="text-indigo-600 dark:text-indigo-400 font-bold">Xaiden Labs</span>, I architect scalable software solutions and secure critical OT/ICS environments that reduce operational risk and drive real business growth.
            </p>


            <div className="flex flex-col sm:flex-row gap-4 opacity-0 animate-fade-in-up delay-900">
              <Link
                href="#projects"
                onClick={(e) => handleSmoothScroll(e, "#projects")}
                className="group bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-xl hover:shadow-2xl hover:shadow-indigo-500/25 dark:hover:shadow-purple-500/25 transition-all duration-300 flex items-center justify-center font-semibold text-lg hover:scale-105 hover:-translate-y-1"
              >
                View My Work
                <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
              <Link
                href="#contact"
                onClick={handleResumeClick}
                className="group border-2 border-indigo-200 dark:border-indigo-700 text-indigo-700 dark:text-indigo-400 px-8 py-4 rounded-xl hover:bg-indigo-50 dark:hover:bg-indigo-900/30 hover:border-indigo-300 dark:hover:border-indigo-600 transition-all duration-300 flex items-center justify-center font-semibold text-lg hover:scale-105 hover:-translate-y-1 backdrop-blur-sm cursor-pointer"
              >
                My Resume
              </Link>
            </div>

            <div className="flex flex-wrap gap-3 mt-12 opacity-0 animate-fade-in-up delay-1100">
              {[
                "Next.js",
                "Laravel",
                "TypeScript",
                "OT/ICS Security",
                "System Design",
                "AWS",
                "Splunk SIEM",
                "Purdue Model",
                "CrowdStrike EDR",
                "Web3"
              ].map((skill, index) => (
                <span
                  key={skill}
                  className="px-4 py-2 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm text-gray-700 dark:text-gray-300 rounded-full text-sm font-medium border border-gray-200/50 dark:border-gray-700/50 hover:border-indigo-300 dark:hover:border-indigo-600 hover:bg-indigo-50/50 dark:hover:bg-indigo-900/30 transition-all duration-300 hover:scale-105"
                  style={{ animationDelay: `${1200 + index * 100}ms` }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center justify-center mt-12 lg:mt-0">
            <div className="relative group w-full max-w-xl mx-auto">
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-[2.5rem] blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative bg-white/5 dark:bg-white/5 p-4 rounded-[2.5rem] shadow-xl backdrop-blur-sm border border-white/10 aspect-square">
                <div className="grid grid-cols-3 grid-rows-3 gap-3 w-full h-full p-2">
                  {/* Item 1: Top Left - 1x1 */}
                  <div className="relative overflow-hidden rounded-2xl aspect-square col-span-1 bg-indigo-100 dark:bg-indigo-950/50 group-hover:scale-105 transition-transform duration-500">
                    <img
                      src="/assets/me.jpeg"
                      alt="Alfred"
                      className="absolute max-w-none object-cover"
                      style={{
                        width: "calc(300% + 1.5rem)",
                        height: "calc(300% + 1.5rem)",
                        left: "0",
                        top: "0",
                      }}
                    />
                    <div className="absolute inset-0 bg-indigo-900/0 group-hover:bg-indigo-900/10 transition-colors duration-300"></div>
                  </div>

                  {/* Item 2: Top Right (Main) - 2x2 */}
                  <div className="relative overflow-hidden rounded-3xl aspect-square col-span-2 row-span-2 bg-indigo-100 dark:bg-indigo-950/50 group-hover:scale-[1.02] transition-transform duration-500">
                    <img
                      src="/assets/me.jpeg"
                      alt="Alfred"
                      className="absolute max-w-none object-cover"
                      style={{
                        width: "calc(150% + 0.75rem)",
                        height: "calc(150% + 0.75rem)",
                        left: "calc(-50% - 0.375rem)", // -50% of self width ~ -1 grid unit
                        top: "0",
                      }}
                    />
                    <div className="absolute inset-0 bg-indigo-900/0 group-hover:bg-indigo-900/10 transition-colors duration-300"></div>
                  </div>

                  {/* Item 3: Mid Left - 1x1 */}
                  <div className="relative overflow-hidden rounded-2xl aspect-square col-span-1 bg-indigo-100 dark:bg-indigo-950/50 group-hover:scale-105 transition-transform duration-500">
                    <img
                      src="/assets/me.jpeg"
                      alt="Alfred"
                      className="absolute max-w-none object-cover"
                      style={{
                        width: "calc(300% + 1.5rem)",
                        height: "calc(300% + 1.5rem)",
                        left: "0",
                        top: "calc(-100% - 0.75rem)",
                      }}
                    />
                    <div className="absolute inset-0 bg-indigo-900/0 group-hover:bg-indigo-900/10 transition-colors duration-300"></div>
                  </div>

                  {/* Item 4: Bottom Left - 1x1 */}
                  <div className="relative overflow-hidden rounded-2xl aspect-square col-span-1 bg-indigo-100 dark:bg-indigo-950/50 group-hover:scale-105 transition-transform duration-500">
                    <img
                      src="/assets/me.jpeg"
                      alt="Alfred"
                      className="absolute max-w-none object-cover"
                      style={{
                        width: "calc(300% + 1.5rem)",
                        height: "calc(300% + 1.5rem)",
                        left: "0",
                        top: "calc(-200% - 1.5rem)",
                      }}
                    />
                    <div className="absolute inset-0 bg-indigo-900/0 group-hover:bg-indigo-900/10 transition-colors duration-300"></div>
                  </div>

                  {/* Item 5: Bottom Mid - 1x1 */}
                  <div className="relative overflow-hidden rounded-2xl aspect-square col-span-1 bg-indigo-100 dark:bg-indigo-950/50 group-hover:scale-105 transition-transform duration-500">
                    <img
                      src="/assets/me.jpeg"
                      alt="Alfred"
                      className="absolute max-w-none object-cover"
                      style={{
                        width: "calc(300% + 1.5rem)",
                        height: "calc(300% + 1.5rem)",
                        left: "calc(-100% - 0.75rem)",
                        top: "calc(-200% - 1.5rem)",
                      }}
                    />
                    <div className="absolute inset-0 bg-indigo-900/0 group-hover:bg-indigo-900/10 transition-colors duration-300"></div>
                  </div>

                  {/* Item 6: Bottom Right - 1x1 */}
                  <div className="relative overflow-hidden rounded-2xl aspect-square col-span-1 bg-indigo-100 dark:bg-indigo-950/50 group-hover:scale-105 transition-transform duration-500">
                    <img
                      src="/assets/me.jpeg"
                      alt="Alfred"
                      className="absolute max-w-none object-cover"
                      style={{
                        width: "calc(300% + 1.5rem)",
                        height: "calc(300% + 1.5rem)",
                        left: "calc(-200% - 1.5rem)",
                        top: "calc(-200% - 1.5rem)",
                      }}
                    />
                    <div className="absolute inset-0 bg-indigo-900/0 group-hover:bg-indigo-900/10 transition-colors duration-300"></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex space-x-4 mt-8 opacity-0 animate-fade-in-up delay-1100 z-10">

              <Link
                href="https://x.com/xaidenlabs"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative w-12 h-12 flex items-center justify-center bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm text-gray-600 dark:text-gray-400 rounded-xl dark:border-gray-700/50 transition-all duration-300 hover:scale-110 hover:-translate-y-1"
              >
                <FaXTwitter size={20} />
              </Link>
              <Link
                href="https://github.com/xaidenlabs"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative w-12 h-12 flex items-center justify-center bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm text-gray-600 dark:text-gray-400 rounded-xl dark:border-gray-700/50 transition-all duration-300 hover:scale-110 hover:-translate-y-1"
              >
                <Github size={20} />
              </Link>
              <Link
                href="https://t.me/xaidenlabs"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative w-12 h-12 flex items-center justify-center bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm text-gray-600 dark:text-gray-400 rounded-xl dark:border-gray-700/50 transition-all duration-300 hover:scale-110 hover:-translate-y-1"
              >
                <FaTelegram size={20} />
              </Link>
              <Link
                href="https://www.linkedin.com/in/dadieng-alfred-5529a926a/"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative w-12 h-12 flex items-center justify-center bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm text-gray-600 dark:text-gray-400 rounded-xl dark:border-gray-700/50 transition-all duration-300 hover:scale-110 hover:-translate-y-1"
              >
                <Linkedin size={20} />
              </Link>
              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${process.env.NEXT_PUBLIC_CONTACT_EMAIL}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative w-12 h-12 flex items-center justify-center bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm text-gray-600 dark:text-gray-400 rounded-xl dark:border-gray-700/50 transition-all duration-300 hover:scale-110 hover:-translate-y-1 delay-300"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
