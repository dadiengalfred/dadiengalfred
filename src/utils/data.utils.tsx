import { NavLink, Article, Service, Experience } from "./types.utils";
import { Code2, Terminal, Cpu } from "lucide-react";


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
  }
];

export const experiences: Experience[] = [
  {
    title: "Senior Software Engineer",
    href: "",
    company: "Northstar Systems",
    location: "Lagos / Remote",
    period: "Jan 2024 - Present",
    description: `<strong>Distributed Systems:</strong> Designed and shipped a Go-based event-processing service handling <strong>18 million events per day</strong> while preserving idempotency during retries.
    <br><br>
    <strong>Reliability:</strong> Reduced high-severity incident recovery time by <strong>38%</strong> by adding distributed tracing, service-level dashboards, and tested recovery playbooks.
    <br><br>
    <strong>Cloud Infrastructure:</strong> Led the migration of six backend services to Kubernetes with readiness checks, staged releases, and automated rollback controls.
    <br><br>
    <strong>Secure Delivery:</strong> Introduced threat modeling and dependency verification into CI, preventing vulnerable builds from reaching production.
    <br><br>
    <strong>Leadership:</strong> Participated in a five-person on-call rotation, led blameless incident reviews, and mentored two junior engineers.`,
    focusAreas: "Go, Distributed Systems, Kubernetes, Observability, Secure CI/CD"
  },
  {
    title: "Founder & Lead Software Engineer",
    href: "https://www.xaidenlabs.com",
    company: "Xaiden Labs",
    location: "Abuja, FCT",
    period: "Jan 2022 - Present",
    description: `<strong>SaaS Architecture:</strong> Designed and deployed architecture for 12+ custom applications, supporting 200% year-over-year user growth.
    <br><br>
    <strong>Business Impact:</strong> Delivered e-commerce solutions processing over <strong>$50,000</strong> in Gross Transaction Volume (GTV) within the first year.
    <br><br>
    <strong>Web3 Innovation:</strong> Led the development of 3 decentralized applications (dApps) incorporating Civic Auth and Solana Pay.
    <br><br>
    <strong>DevOps Efficiency:</strong> Established CI/CD pipelines that reduced production bugs by <strong>60%</strong> and improved deployment frequency by <strong>3x</strong>.`,
    focusAreas: "SaaS Architecture, Business Impact, Web3 Innovation, DevOps Efficiency"
  },
  {
    title: "Remote Software Engineer",
    href: "",
    company: "Earn Superteam",
    location: "Remote",
    period: "Jan 2025 - Jun 2025",
    description: `<strong>Performance Engineering:</strong> Optimized algorithms to reduce Time-to-Interactive (TTI) by <strong>1.5 seconds</strong>, boosting SEO and session duration.
    <br><br>
    <strong>UI/UX Refactor:</strong> Refactored core user dashboards using React best practices, driving a <strong>20% increase</strong> in Daily Active User (DAU) engagement.
    <br><br>
    <strong>Reliability:</strong> Implemented automated testing ensuring 100% reliability of wallet connections.`,
    focusAreas: "Performance Engineering, UI/UX Refactor, Reliability, React"
  },
  {
    title: "Software Project Engineer",
    href: "",
    company: "Salford & CO",
    location: "Abuja, FCT",
    period: "Feb 2024 - Jan 2025",
    description: `<strong>Cost Optimization:</strong> Executed a resource allocation plan that cut operational cloud infrastructure costs by <strong>20%</strong> without compromising uptime.
    <br><br>
    <strong>Leadership:</strong> Led a multidisciplinary team of 5 engineers to deliver critical infrastructure projects under strict Agile sprints.
    <br><br>
    <strong>Delivery Acceleration:</strong> Reduced project delivery cycles by <strong>30%</strong> through improved sprint planning and Agile methodologies.`,
    focusAreas: "Cost Optimization, Leadership, Delivery Acceleration, Agile"
  },
  {
    title: "Software Engineer",
    href: "",
    company: "Meridian Cloud Labs",
    location: "Abuja / Hybrid",
    period: "Jul 2021 - Dec 2023",
    description: `<strong>Backend Engineering:</strong> Built Python and TypeScript APIs for a multi-tenant logistics platform used by <strong>40 business customers</strong>.
    <br><br>
    <strong>Architecture:</strong> Replaced synchronous background work with a queue-based architecture, reducing API timeout errors by <strong>62%</strong>.
    <br><br>
    <strong>Release Quality:</strong> Added integration tests, deployment checks, and PostgreSQL migration safeguards to the release pipeline.
    <br><br>
    <strong>Application Security:</strong> Implemented role-based access control and audit logging for sensitive customer operations.
    <br><br>
    <strong>Collaboration:</strong> Worked with product, QA, and support teams to convert customer problems into scoped engineering deliverables.`,
    focusAreas: "Python, TypeScript, APIs, PostgreSQL, Queue Architecture, RBAC"
  },
  {
    title: "Graduate Software Engineer",
    href: "",
    company: "Arowwai Industries",
    location: "Abuja, FCT",
    period: "March 2023 - Dec 2023",
    description: `<strong>Process Automation:</strong> Implemented automation scripts that reduced administrative data entry time by <strong>25%</strong>.
    <br><br>
    <strong>Documentation:</strong> Authored operational runbooks that reduced new hire onboarding time by <strong>20%</strong>.`,
    focusAreas: "Process Automation, Documentation, Scripting"
  }
];
