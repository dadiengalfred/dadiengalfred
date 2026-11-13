import { NavLink, Article, Service, Experience } from "./types.utils";
import { Code2, Terminal, Cpu } from "lucide-react";

export interface SecurityLab {
  title: string;
  focus: string;
  description: string;
}


export const navLinks: NavLink[] = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Services", href: "#services" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "#contact" },
];


export const articles: Article[] = [
  {
    title: "A Framework for Effective Writing",
    description: "A look into the structured process I use for all my work, this piece breaks down my framework for turning raw research and ideas into clear, effective writing.",
    image: "/assets/projects/proj1.png",
    link: "https://angrypacifist.substack.com/p/research-and-drafting?r=ot0to",
    whatFor: "Personal",
    topics: ["Writing Process", "Content Strategy", "Research Skills", "Thought Leadership"],
  },
  {
    title: "Deus Ex DAT",
    description: "A deep dive analysis into the Digital Asset Treasuries landscape on Solana, exploring their potential for onboarding institutional capital.",
    image: "/assets/projects/deus-ex-dat.jpg",
    link: "https://angrypacifist.substack.com/p/deus-ex-dat",
    whatFor: "Personal",
    topics: ["Digital Asset Treasuries", "Research", "Financial Analysis", "Wall Street"],
  },
  {
    title: "Nigeria's EV Revolution",
    description: "A deep-dive market analysis of Nigeria's EV and EV charging infrastructure.",
    image: "/assets/projects/proj2.png",
    link: "https://angrypacifist.substack.com/p/advancing-electric-mobility?r=ot0to",
    whatFor: "Bounty",
    topics: ["Market Analysis", "Technology Analysis ", "Emerging Markets", "Nigeria"],
  },
  {
    title: "An Introduction to Futarchy",
    description: "An exploration of advanced DAO governance models. This article breaks down the concept of Futarchy—a system where prediction markets determine policy.",
    image: "/assets/projects/proj3.png",
    link: "https://angrypacifist.substack.com/p/the-meta-dao-and-futarchy?r=ot0to",
    topics: ["DAO Governance", "Futarchy", "Web3", "Blockchain"],
    whatFor: "Hackathon",
  }
];

export const services: Service[] = [
  {
    icon: <Code2 size={48} className='text-indigo-600' />,
    title: "Custom SaaS Development",
    description: "Full-cycle development from architecture to deployment using Next.js and Laravel. I build systems designed to handle 200%+ growth.",
    features: ["System Architecture Design", "Scalable Backend Development", "Responsive Frontend Implementation", "Performance Optimization"],
    isPopular: true
  },
  {
    icon: <Cpu size={48} className='text-indigo-600' />,
    title: "Web3 dApp Engineering",
    description: "Bridging the gap between Web2 and Web3. I integrate Solana Pay, wallet connections, and Civic Auth into seamless user interfaces.",
    features: ["Solana Pay Integration", "Wallet Adapter Implementation", "Civic Auth Integration", "Smart Contract Interaction"],
    isPopular: false
  },
  {
    icon: <Terminal size={48} className='text-indigo-600' />,
    title: "DevOps & Infrastructure Optimization",
    description: "Auditing current workflows to reduce cloud costs (proven 20% reduction) and establishing CI/CD pipelines to cut production bugs.",
    features: ["Cloud Cost Auditing", "CI/CD Pipeline Setup", "Infrastructure as Code", "Automated Testing Suites"],
    isPopular: false
  },
  {
    icon: <Code2 size={48} className='text-indigo-600' />,
    title: "OT/ICS Security Engineering",
    description: "Designing and securing industrial control systems with a focus on plant safety, Purdue Model segmentation, and maintaining operational continuity.",
    features: ["Industrial DMZ Design", "Network Segmentation", "DCS & PLC Security", "Compensating Controls"],
    isPopular: false
  },
  {
    icon: <Cpu size={48} className='text-indigo-600' />,
    title: "Technical Risk Assessment & SIEM",
    description: "Evaluating asset criticality and exploitability within the physical context. Aligning technical controls with NIST/CIS frameworks and tuning Splunk/Sentinel.",
    features: ["Vulnerability Assessment", "Risk Mitigation", "Splunk Enterprise", "Threat Hunting"],
    isPopular: false
  }
];

export const experiences: Experience[] = [
  {
    title: "Founder, Lead Software & Cyber Security Engineer",
    href: "https://www.xaidenlabs.com",
    company: "Xaiden Labs",
    location: "Abuja, FCT",
    period: "Jan 2022 to Present",
    description: `<strong>SaaS Architecture:</strong> Designed and deployed architecture for 12+ custom applications, supporting 200% year-over-year user growth.
    <br><br>
    <strong>OT/ICS Security:</strong> Designed and deployed Purdue-model network segmentation for critical environments and directed SIEM onboarding for endpoint behavior monitoring.
    <br><br>
    <strong>Business Impact:</strong> Delivered e-commerce solutions processing over <strong>$50,000</strong> in Gross Transaction Volume (GTV) within the first year.
    <br><br>
    <strong>Web3 Innovation:</strong> Led the development of 3 decentralized applications (dApps) incorporating Civic Auth and Solana Pay.
    <br><br>
    <strong>DevOps Efficiency:</strong> Established CI/CD pipelines that reduced production bugs by <strong>60%</strong> and improved deployment frequency by <strong>3x</strong>.`,
    focusAreas: "SaaS Architecture, OT/ICS Security, Web3 Innovation, DevOps Efficiency"
  },
  {
    title: "Security & Software Engineer",
    href: "",
    company: "Earn Superteam",
    location: "Remote",
    period: "Jan 2020 to Present",
    description: `<strong>Performance Engineering:</strong> Optimized algorithms to reduce Time-to-Interactive (TTI) by <strong>1.5 seconds</strong>, boosting SEO and session duration.
    <br><br>
    <strong>Security Engineering:</strong> Applied system-hardening standards across Windows and Linux environments, and tuned Splunk SPL searches for threat hunting.
    <br><br>
    <strong>UI/UX Refactor:</strong> Refactored core user dashboards using React best practices, driving a <strong>20% increase</strong> in Daily Active User (DAU) engagement.
    <br><br>
    <strong>Reliability:</strong> Implemented automated testing ensuring 100% reliability of wallet connections.`,
    focusAreas: "Performance Engineering, Security Engineering, Reliability, React"
  },
  {
    title: "Software & Information Security Engineer",
    href: "",
    company: "Salford & CO",
    location: "Abuja, FCT",
    period: "Feb 2018 to Jan 2020",
    description: `<strong>Cost Optimization:</strong> Executed a resource allocation plan that cut operational cloud infrastructure costs by <strong>20%</strong> without compromising uptime.
    <br><br>
    <strong>Vulnerability Management:</strong> Conducted technical risk assessments and implemented cybersecurity frameworks (NIST SP 800-53).
    <br><br>
    <strong>Leadership:</strong> Led a multidisciplinary team of 5 engineers to deliver critical infrastructure projects under strict Agile sprints.
    <br><br>
    <strong>Delivery Acceleration:</strong> Reduced project delivery cycles by <strong>30%</strong> through improved sprint planning and Agile methodologies.`,
    focusAreas: "Cost Optimization, Vulnerability Management, Leadership, Agile"
  },
  {
    title: "Graduate Software Engineer",
    href: "",
    company: "Arowwai Industries",
    location: "Abuja, FCT",
    period: "March 2016 to Jan 2018",
    description: `<strong>Process Automation:</strong> Implemented automation scripts that reduced administrative data entry time by <strong>25%</strong>.
    <br><br>
    <strong>Infrastructure Management:</strong> Administered Active Directory and Windows Server environments, focusing on role-based access control (RBAC).
    <br><br>
    <strong>Documentation:</strong> Authored operational runbooks that reduced new hire onboarding time by <strong>20%</strong>.`,
    focusAreas: "Process Automation, Infrastructure, RBAC, Scripting"
  }
];

export const securityLabs: SecurityLab[] = [
  {
    title: "Purdue Model Industrial DMZ Simulation",
    focus: "OT/ICS Network Segmentation",
    description: "Designed and implemented a simulated Level 3.5 Industrial DMZ using GNS3 and pfSense. Configured strict ACLs and firewall rules to isolate IT networks from simulated PLC endpoints, preventing unauthorized remote access while allowing historian data aggregation."
  },
  {
    title: "Splunk SIEM Threat Hunting Lab",
    focus: "Detection Engineering & Log Analysis",
    description: "Configured a lab environment with Active Directory and Windows endpoints forwarding Sysmon logs to Splunk Enterprise. Authored custom SPL queries to detect lateral movement (Pass-the-Hash) and anomalous PowerShell execution mapped to the MITRE ATT&CK framework."
  },
  {
    title: "ICS/SCADA Security & CTF Competitions",
    focus: "Vulnerability Management & Packet Analysis",
    description: "Participate in simulated ICS/SCADA penetration testing scenarios. Conduct packet analysis on Modbus/TCP traffic using Wireshark and identify vulnerabilities in simulated HMI web interfaces to test compensating controls."
  }
];
