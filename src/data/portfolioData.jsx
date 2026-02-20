// ============================================================
// 🔧 PORTFOLIO DATA - Edit this ONE file to update everything!
// ============================================================

import { FaPython, FaReact, FaNodeJs, FaGithub, FaDocker, FaAws, FaDatabase, FaBrain, FaTerminal, FaInstagram, FaEnvelope } from "react-icons/fa";

// ----------------------------
// 👤 PERSONAL INFO
// ----------------------------
export const personalInfo = {
    name: "RANJITH",
    tagline: "AI Engineer & Vibe Coder",
    profileImage: "/me.jpeg",
    profileImageAlt: "Profile",
    resumeLink: "#", // Add your resume link here
    bio: "I build practical, scalable AI systems—including LLM-powered applications and distributed sensor networks—by blending applied engineering with rapid, intuitive Vibe Coding. My focus is on creating intelligent products that simplify complex technical workflows and deliver seamless user experiences.",
};

// ----------------------------
// 🧭 NAVBAR
// ----------------------------
export const navConfig = {
    logo: "Portfolio",
    logoAccent: ".",
    links: [
        { title: "Home", link: "#home" },
        { title: "About", link: "#about" },
        { title: "Skills", link: "#skills" },
        { title: "Projects", link: "#projects" },
        { title: "Contact", link: "#contact" },
    ],
};

// ----------------------------
// 🏠 HERO SECTION
// ----------------------------
export const heroConfig = {
    subtitle: "AI Engineer & Vibe Coder",
    overlayTitle: "RANJITH",
    overlaySubtitle: "Vibe Coder",
    ctaButtons: [
        { text: "VIEW MY WORK", href: "#projects", variant: "primary" },
        { text: "CONTACT ME", href: "#contact", variant: "secondary" },
    ],
    splitTextConfig: {
        delay: 50,
        duration: 1.25,
        ease: "power3.out",
        splitType: "chars",
        from: { opacity: 0, y: 40 },
        to: { opacity: 1, y: 0 },
        threshold: 0.1,
        rootMargin: "-100px",
    },
};

// ----------------------------
// 📖 ABOUT SECTION
// ----------------------------
export const aboutConfig = {
    title: { main: "About", accent: "Me" },
    paragraphs: [
        <>
            I am an engineering graduate with a <strong className="animate-text">B.Tech in Artificial Intelligence and Data Science</strong>, driven by a passion for building intelligent and user-centric technology solutions. My academic foundation is rooted in <strong className="animate-text">Machine Learning</strong> and data-driven problem solving, which I apply to create practical, AI-powered applications.
        </>,
        <>
            My experience spans the full development lifecycle—from <strong className="animate-text">problem analysis and system design</strong> to <strong className="animate-text">deployment and technical documentation</strong>. I thrive in environments where technical accuracy meets creative development.
        </>,
        <>
            My mission is to simplify technology through <strong className="animate-text">"Vibe Coding"</strong>—merging intuitive design with intelligent automation to make digital workflows accessible and guiding.
        </>,
    ],
};

// ----------------------------
// 💡 SKILLS
// ----------------------------
export const skillsConfig = {
    title: { main: "Technical", accent: "Skills" },
    items: [
        { name: "Python & AI", icon: FaPython, desc: "TensorFlow, PyTorch, Pandas, Scikit-learn" },
        { name: "React Frontend", icon: FaReact, desc: "Hooks, Context API, Modern UI/UX" },
        { name: "Node.js Backend", icon: FaNodeJs, desc: "Express, REST APIs, Authentication" },
        { name: "Machine Learning", icon: FaBrain, desc: "Model Training, NLP, Deployment" },
        { name: "Cloud & DevOps", icon: FaAws, desc: "AWS (VPC, EC2), Docker, CI/CD" },
        { name: "Database Management", icon: FaDatabase, desc: "SQL, MongoDB, Vector DBs" },
        { name: "Version Control", icon: FaGithub, desc: "Git Flow, Code Review, Collaboration" },
        { name: "Scripting & Automation", icon: FaTerminal, desc: "Bash, Shell Scripting, Automation" },
    ],
};

// ----------------------------
// 🚀 PROJECTS
// ----------------------------
export const projectsConfig = {
    title: { main: "My", accent: "Projects" },
    items: [
        {
            title: "AI Chatbot Assistant",
            description: "An intelligent conversational agent built with NLP techniques and Transformer models to assist users in real-time.",
            tags: ["Python", "TensorFlow", "React", "FastAPI"],
            links: { github: "#", demo: "#" },
        },
        {
            title: "Predictive Analytics Dashboard",
            description: "A data visualization platform that leverages machine learning to forecast trends and provide actionable insights.",
            tags: ["Python", "Pandas", "D3.js", "Flask"],
            links: { github: "#", demo: "#" },
        },
        {
            title: "Cloud Automation Workflow",
            description: "A comprehensive automation suite for deploying and managing containerized applications on AWS.",
            tags: ["Docker", "AWS", "Bash", "Terraform"],
            links: { github: "#", demo: "#" },
        },
    ],
};

// ----------------------------
// 📬 CONTACT SECTION
// ----------------------------
export const contactConfig = {
    title: { main: "Get In", accent: "Touch" },
    subtitle: "Currently looking for new opportunities, my inbox is always open. Whether you have a question or just want to say hi, I'll try my best to get back to you!",
    formFields: [
        { name: "name", type: "text", placeholder: "Name", required: true },
        { name: "email", type: "email", placeholder: "Email", required: true },
        { name: "message", type: "textarea", placeholder: "Message", rows: 5, required: true },
    ],
    submitText: "Send Message",
};

// ----------------------------
// 🔗 SOCIAL LINKS
// ----------------------------
export const socialLinks = [
    { name: "Instagram", icon: FaInstagram, url: "https://www.instagram.com/mr.amma.soulboy_3/", color: "#E1306C" },
    { name: "GitHub", icon: FaGithub, url: "https://github.com/ranju03", color: "#ffffff" },
    { name: "Email", icon: FaEnvelope, url: "mailto:ranjith030325@gmail.com", color: "#10B981" },
];
