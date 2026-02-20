import React from "react";
import { motion } from "framer-motion";
import { FaPython, FaReact, FaNodeJs, FaGithub, FaDocker, FaAws, FaDatabase, FaBrain, FaTerminal } from "react-icons/fa";

const skills = [
    { name: "Python & AI", icon: <FaPython />, desc: "TensorFlow, PyTorch, Pandas, Scikit-learn" },
    { name: "React Frontend", icon: <FaReact />, desc: "Hooks, Context API, Modern UI/UX" },
    { name: "Node.js Backend", icon: <FaNodeJs />, desc: "Express, REST APIs, Authentication" },
    { name: "Machine Learning", icon: <FaBrain />, desc: "Model Training, NLP, Deployment" },
    { name: "Cloud & DevOps", icon: <FaAws />, desc: "AWS (VPC, EC2), Docker, CI/CD" },
    { name: "Database Management", icon: <FaDatabase />, desc: "SQL, MongoDB, Vector DBs" },
    { name: "Version Control", icon: <FaGithub />, desc: "Git Flow, Code Review, Collaboration" },
    { name: "Scripting & Automation", icon: <FaTerminal />, desc: "Bash, Shell Scripting, Automation" },
];

const Skills = () => {
    return (
        <section id="skills" className="section" style={{ position: "relative", background: "transparent" }}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    style={{ maxWidth: "1200px", margin: "0 auto" }}
                >
                    <h2 style={{ textAlign: "center", fontSize: "2.5rem", marginBottom: "4rem" }}>
                        <span className="animate-text">Technical</span> <span className="text-gradient">Skills</span>
                    </h2>

                    {/* Staggered Animation Container */}
                    <motion.div
                        variants={{
                            hidden: { opacity: 0 },
                            visible: {
                                opacity: 1,
                                transition: { staggerChildren: 0.1 }
                            }
                        }}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        style={{
                            display: "flex",
                            flexDirection: "row",
                            flexWrap: "wrap",
                            justifyContent: "center",
                            gap: "25px",
                        }}
                    >
                        {skills.map((skill, index) => (
                            <motion.div
                                key={index}
                                variants={{
                                    hidden: { opacity: 0, y: 20 },
                                    visible: { opacity: 1, y: 0, transition: { duration: 0.5, type: "spring", stiffness: 50 } }
                                }}
                                whileHover={{
                                    scale: 1.05,
                                    y: -5,
                                    borderColor: "var(--accent-cyan)",
                                    background: "linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(0, 0, 0, 0.9))",
                                    boxShadow: "0 0 25px rgba(16, 185, 129, 0.2)"
                                }}
                                style={{
                                    background: "linear-gradient(135deg, rgba(30,30,40,0.6), rgba(10,10,15,0.8))",
                                    border: "1px solid rgba(255,255,255,0.08)",
                                    padding: "30px 50px",
                                    borderRadius: "100px",
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "25px",
                                    backdropFilter: "blur(10px)",
                                    cursor: "default",
                                    minWidth: "auto"
                                }}
                            >
                                <div style={{ fontSize: "3rem", color: "var(--accent-cyan)", display: "flex", alignItems: "center" }}>
                                    {skill.icon}
                                </div>
                                <div>
                                    <h3 className="animate-text" style={{ fontSize: "1.5rem", margin: 0, fontWeight: "600" }}>{skill.name}</h3>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Skills;
