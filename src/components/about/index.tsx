import { useState, useEffect, useRef } from "react";
import { ExperienceCard } from "./experience-card";
import { experiences, securityLabs } from "@/utils/data.utils";
// import { Skill } from "@/utils/types.utils";
import { Code2, Terminal, Cpu, GraduationCap, Award, ShieldAlert } from "lucide-react";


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
                  <strong className="block text-xl md:text-2xl text-gray-900 dark:text-white mb-4">Engineer. Founder. Cyber Security Expert.</strong>
                  I am a results-driven Software Engineer and Cyber Security Expert with a background in engineering leadership and digital entrepreneurship. My approach is &quot;Product-Led&quot; and security-first&mdash;meaning I design scalable systems that solve business problems while ensuring robust protection against cyber threats.
                  <br />
                  <br />
                  Currently, I lead <strong>Xaiden Labs</strong>, where I specialize in full-stack development (Next.js, Laravel), software architecture, and <strong>OT/ICS Security</strong>. I build, secure, and monitor operational technology environments, translating cybersecurity frameworks into practical technical controls (like Purdue-model segmentation, firewalls, and EDR/NDR deployments).
                  <br />
                  <br />
                  Whether I am processing over <strong>$50,000 in transaction volume</strong> for clients or performing technical risk assessments on critical plant infrastructure, my objective is to reduce cyber risk and operational costs without introducing unacceptable safety impacts.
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

              {/* OT/ICS Architecture */}
              <div className="mb-8">
                <h4 className="flex items-center gap-3 text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  <Code2 size={28} className="text-indigo-600 dark:text-indigo-400" />
                  OT/ICS Architecture & Cybersecurity
                </h4>
                <ul className="list-disc ml-10 text-gray-700 dark:text-gray-300">
                  <li><strong>Purdue Model Architecture:</strong> Designing Industrial DMZ and network segmentation.</li>
                  <li><strong>Industrial Systems:</strong> Securing DCS, PLCs, HMIs, and engineering workstations.</li>
                  <li><strong>Risk Assessments:</strong> Evaluating asset criticality, exploitability, and operational impact.</li>
                  <li><strong>Vulnerability Management:</strong> Implementing compensating controls when patching is unsafe.</li>
                </ul>
              </div>

              {/* Infrastructure Security */}
              <div className="mb-8">
                <h4 className="flex items-center gap-3 text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  <Cpu size={28} className="text-indigo-600 dark:text-indigo-400" />
                  Infrastructure & Network Security
                </h4>
                <ul className="list-disc ml-10 text-gray-700 dark:text-gray-300">
                  <li><strong>Network Security:</strong> Firewalls (Palo Alto, Cisco), VLANs, ACLs, and Data Diodes.</li>
                  <li><strong>System Hardening:</strong> Windows Server, Red Hat/Ubuntu Linux, SSH key authentication.</li>
                  <li><strong>Endpoint Protection:</strong> Deploying and tuning CrowdStrike Falcon and Microsoft Defender.</li>
                </ul>
              </div>

              {/* SIEM & Detection Engineering */}
              <div className="mb-8">
                <h4 className="flex items-center gap-3 text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  <Terminal size={28} className="text-indigo-600 dark:text-indigo-400" />
                  SIEM & Detection Engineering
                </h4>
                <ul className="list-disc ml-10 text-gray-700 dark:text-gray-300">
                  <li><strong>SIEM Operations:</strong> Configuring Splunk Enterprise, log ingestion, and Microsoft Sentinel.</li>
                  <li><strong>Detection Tuning:</strong> Identifying abnormal controller communications and unusual activity.</li>
                  <li><strong>Incident Investigation:</strong> Correlating endpoint, network, and firewall telemetry.</li>
                </ul>
              </div>

              {/* Qualifications */}
              <div className="mb-8" id="qualifications">
                <h3 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white mt-12">
                  Key <span className="text-indigo-600 dark:text-indigo-400">Qualifications</span>
                </h3>
                <ul className="list-disc ml-6 text-gray-700 dark:text-gray-300 space-y-3">
                  <li><strong>5+ Years Experience:</strong> Hands-on cybersecurity engineering, software operations, and OT/ICS security experience.</li>
                  <li><strong>System Hardening:</strong> Extensive experience securing Windows and Linux operating systems.</li>
                  <li><strong>Security Tooling:</strong> Proficient with EDR, NDR, IDS/IPS, and SIEM technologies (Splunk, CrowdStrike, Defender).</li>
                  <li><strong>Risk & Vulnerability Assessments:</strong> Expertise in performing technical cybersecurity risk assessments and vulnerability management.</li>
                  <li><strong>Network Fundamentals:</strong> Deep understanding of Layer 2/3 routing, VLANs, ACLs, firewalls, and segmentation.</li>
                  <li><strong>OT Architecture:</strong> Strong grasp of Purdue-model OT architecture and Industrial DMZ implementations.</li>
                  <li><strong>Industrial Systems:</strong> Familiarity with DCS, PLC, HMI, historians, and engineering workstation environments.</li>
                  <li><strong>Collaboration & Communication:</strong> Ability to work alongside plant engineers and explain technical risks clearly to nontechnical stakeholders.</li>
                  <li><strong>Governance & Compliance:</strong> Experience translating governance and compliance frameworks (NIST, CIS) into technical implementations.</li>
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
                      <h4 className="text-xl font-bold text-gray-900 dark:text-white">Bachelor of Science (B.Sc.) in Information Technology & Software Engineering</h4>
                      <p className="text-gray-600 dark:text-gray-400">Lincoln University College, Malaysia (NSUK Campus)</p>
                      <p className="text-sm text-indigo-600 dark:text-indigo-400 font-medium">Feb 2024 to Feb 2026</p>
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
                    Professional Honors
                  </h4>
                  <ul className="list-disc ml-10 text-gray-700 dark:text-gray-300 space-y-2">
                    <li><strong>Web3 & Blockchain Bounty Winner (Superteam):</strong> Recognized for top-tier performance in developing decentralized applications and Solana ecosystem contributions.</li>
                    <li><strong>Engineering Excellence Award:</strong> For innovation, system design, and cost saving automation in full stack architecture.</li>
                  </ul>
                </div>

              </div>

              {/* Security Labs & CTFs */}
              <div className="mb-8" id="security-labs">
                <h3 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white mt-12">
                  Security Labs & <span className="text-indigo-600 dark:text-indigo-400">CTFs</span>
                </h3>
                
                <div className="space-y-6">
                  {securityLabs.map((lab, index) => (
                    <div key={index} className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-all">
                      <h4 className="flex items-center gap-2 text-xl font-bold text-gray-900 dark:text-white mb-2">
                        <ShieldAlert size={20} className="text-indigo-600 dark:text-indigo-400" />
                        {lab.title}
                      </h4>
                      <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 mb-3">{lab.focus}</p>
                      <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm">
                        {lab.description}
                      </p>
                    </div>
                  ))}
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
