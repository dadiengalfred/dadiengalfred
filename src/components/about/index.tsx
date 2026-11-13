import { useState, useEffect, useRef } from "react";
import { ExperienceCard } from "./experience-card";
import { experiences } from "@/utils/data.utils";
// import { Skill } from "@/utils/types.utils";
import { Code2, Terminal, Cpu, GraduationCap, Award } from "lucide-react";


const About = () => {
  const [isVisible, setIsVisible] = useState<boolean>(false);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [skillsVisible, setSkillsVisible] = useState<boolean>(false);
  const aboutRef = useRef(null);
  const skillsRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const skillsObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSkillsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (aboutRef.current) observer.observe(aboutRef.current);
    if (skillsRef.current) skillsObserver.observe(skillsRef.current);

    return () => {
      observer.disconnect();
      skillsObserver.disconnect();
    };
  }, []);

  return (
    <section id="about" className="py-20 md:py-32 bg-gradient-to-br from-gray-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-900 dark:to-indigo-950 relative overflow-hidden transition-colors duration-300">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -right-32 w-64 h-64 bg-gradient-to-br from-indigo-400/10 to-purple-400/10 dark:from-indigo-600/20 dark:to-purple-600/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 -left-32 w-96 h-96 bg-gradient-to-tr from-blue-400/10 to-cyan-400/10 dark:from-blue-600/20 dark:to-cyan-600/20 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          ref={aboutRef}
          className={`text-center mb-20 transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
        >
          <div className="inline-block mb-4">
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4">
            About <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-indigo-600 to-purple-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div className={`transform transition-all duration-1000 delay-300 ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'
            }`}>
            <div className="mb-12">
              <div className="prose prose-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                <p className="mb-6">
                  <strong className="block text-xl md:text-2xl text-gray-900 dark:text-white mb-4">Engineer. Founder. Architect.</strong>
                  I am a results-driven Software Engineer with a background in engineering leadership and digital entrepreneurship. My approach is &quot;Product-Led&quot;&mdash;meaning I don&apos;t just write code; I design systems that solve specific business problems.
                  <br />
                  <br />
                  Currently, I lead <strong>Xaiden Labs</strong>, where I specialize in full-stack development (Next.js, Laravel) and software architecture. My work is defined by a focus on quality and return on investment&mdash;whether that&rsquo;s processing over <strong>$50,000 in transaction volume</strong> for clients or reducing infrastructure costs by <strong>20%</strong> through strategic resource management.
                  <br />
                  <br />
                  I am also deeply embedded in the Web3 ecosystem, bridging the gap between secure blockchain utility and intuitive Web2 user experiences.
                </p>
              </div>
            </div>

            <div ref={skillsRef}>
              <h3 className="text-4xl font-bold mb-8 text-gray-900 dark:text-white">
                My <span className="text-indigo-600 dark:text-indigo-400">Skills</span>
              </h3>

              {/* Core Engineering */}
              <div className="mb-8">
                <h4 className="flex items-center gap-3 text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  <Code2 size={28} className="text-indigo-600 dark:text-indigo-400" />
                  Core Engineering
                </h4>
                <ul className="list-disc ml-10 text-gray-700 dark:text-gray-300">
                  <li><strong>Software Architecture:</strong> System design for custom SaaS applications.</li>
                  <li><strong>Full-Stack Development:</strong> Expertise in Next.js, Laravel, and TypeScript.</li>
                  <li><strong>Database Management:</strong> Data modeling and backend optimization.</li>
                  <li><strong>Algorithm Design:</strong> Optimizing data fetching and state management.</li>
                </ul>
              </div>

              {/* Web3 & Blockchain */}
              <div className="mb-8">
                <h4 className="flex items-center gap-3 text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  <Cpu size={28} className="text-indigo-600 dark:text-indigo-400" />
                  Web3 & Blockchain
                </h4>
                <ul className="list-disc ml-10 text-gray-700 dark:text-gray-300">
                  <li><strong>Solana Ecosystem:</strong> Building dApps with Solana Pay and Civic Auth.</li>
                  <li><strong>Smart Contract Integration:</strong> Connecting frontend logic to blockchain utilities.</li>
                </ul>
              </div>

              {/* DevOps & Leadership */}
              <div className="mb-8">
                <h4 className="flex items-center gap-3 text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  <Terminal size={28} className="text-indigo-600 dark:text-indigo-400" />
                  DevOps & Leadership
                </h4>
                <ul className="list-disc ml-10 text-gray-700 dark:text-gray-300">
                  <li><strong>CI/CD Pipelines:</strong> Reducing production bugs by 60% through rigorous pipelines.</li>
                  <li><strong>Technical Leadership:</strong> Leading multidisciplinary engineering teams (Agile/Scrum).</li>
                  <li><strong>Testing & QA:</strong> Automated testing protocols ensuring 100% reliability.</li>
                </ul>
              </div>

              {/* Education & Awards */}
              <div className="mb-8" id="education">
                <h3 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white mt-12">
                  Education & <span className="text-indigo-600 dark:text-indigo-400">Awards</span>
                </h3>

                <div className="mb-6">
                  <div className="flex items-start gap-3">
                    <GraduationCap size={24} className="text-indigo-600 dark:text-indigo-400 mt-1" />
                    <div>
                      <h4 className="text-xl font-bold text-gray-900 dark:text-white">Bachelor of Science (B.Sc.) in Software Engineering</h4>
                      <p className="text-gray-600 dark:text-gray-400">Lincoln University College, Malaysia (NSUK Campus)</p>
                      <p className="text-sm text-indigo-600 dark:text-indigo-400 font-medium">Feb 2024 - Feb 2026</p>
                    </div>
                  </div>
                </div>

                <div className="mb-8">
                  <div className="flex items-start gap-3">
                    <GraduationCap size={24} className="text-indigo-600 dark:text-indigo-400 mt-1" />
                    <div>
                      <h4 className="text-xl font-bold text-gray-900 dark:text-white">National Innovative Diploma (NID) in Software Engineering</h4>
                      <p className="text-gray-600 dark:text-gray-400">Lincoln College, Abuja</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="flex items-center gap-2 text-lg font-bold text-gray-900 dark:text-white mb-2">
                    <Award size={20} className="text-indigo-600 dark:text-indigo-400" />
                    Honors
                  </h4>
                  <ul className="list-disc ml-10 text-gray-700 dark:text-gray-300 space-y-2">
                    <li><strong>Certificate of Excellence in Software Engineering:</strong> Recognized for top-tier performance in System Design.</li>
                    <li><strong>Engineering Excellence Award (Borcelle):</strong> For innovation and cost-saving automation.</li>
                  </ul>
                </div>

              </div>
            </div>
          </div>

          <div className={`transform transition-all duration-1000 delay-500 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0'
            }`}>
            <h3 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">
              Professional <span className="text-indigo-600 dark:text-indigo-400">Experience</span>
            </h3>
            <div className="relative space-y-8">
              {experiences.map((exp, index) => (
                <ExperienceCard
                  key={index}
                  {...exp}
                  delay={index * 200}
                />
              ))}
            </div>
          </div>
        </div>
      </div >
    </section >
  );
};

export default About;
