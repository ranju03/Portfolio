import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { projectsConfig } from "../data/portfolioData.jsx";

const Projects = () => {
    // Stagger animation variants
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 50 },
        show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    };

    return (
        <section id="projects" className="section" style={{ background: "transparent" }}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    viewport={{ once: false, amount: 0.1 }}
                >
                    <h2 style={{ textAlign: "center", fontSize: "3.2rem", marginBottom: "4rem" }}>
                        <span className="animate-text">{projectsConfig.title.main}</span> <span className="text-gradient">{projectsConfig.title.accent}</span>
                    </h2>

                    <motion.div
                        variants={container}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                        style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "30px" }}
                    >
                        {projectsConfig.items.map((project, index) => (
                            <motion.div
                                key={index}
                                variants={item}
                                whileHover={{ y: -10 }}
                                className="glass-card"
                                style={{
                                    background: "rgba(255,255,255,0.03)",
                                    border: "1px solid rgba(59, 51, 51, 0.03)",
                                    padding: "30px",
                                    borderRadius: "15px",
                                    display: "flex",
                                    flexDirection: "column",
                                    justifyContent: "space-between",
                                    height: "100%",
                                    backdropFilter: "blur(10px)",
                                    transition: "border-color 0.3s ease"
                                }}
                                onMouseEnter={(e) => e.target.style.borderColor = "var(--accent-purple)"}
                                onMouseLeave={(e) => e.target.style.borderColor = "rgba(255,255,255,0.05)"}
                            >
                                <div>
                                    <h3 className="animate-text" style={{ fontSize: "1.8rem", marginBottom: "1rem" }}>{project.title}</h3>
                                    <p style={{ color: "var(--text-secondary)", marginBottom: "1.5rem", fontSize: "1.15rem" }}>{project.description}</p>
                                    <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "2rem" }}>
                                        {project.tags.map((tag, i) => (
                                            <span key={i} style={{
                                                fontSize: "1rem",
                                                color: "var(--accent-cyan)",
                                                background: "rgba(16, 185, 129, 0.1)",
                                                padding: "5px 12px",
                                                borderRadius: "20px"
                                            }}>
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <div style={{ display: "flex", gap: "20px" }}>
                                    {project.links.github && (
                                        <a href={project.links.github} style={{ color: "white", fontSize: "1.5rem", transition: "color 0.3s" }} title="View Code"
                                            onMouseEnter={(e) => e.target.style.color = "var(--accent-cyan)"}
                                            onMouseLeave={(e) => e.target.style.color = "white"}
                                        >
                                            <FaGithub />
                                        </a>
                                    )}
                                    {project.links.demo && (
                                        <a href={project.links.demo} style={{ color: "white", fontSize: "1.5rem", transition: "color 0.3s" }} title="Live Demo"
                                            onMouseEnter={(e) => e.target.style.color = "var(--accent-cyan)"}
                                            onMouseLeave={(e) => e.target.style.color = "white"}
                                        >
                                            <FaExternalLinkAlt />
                                        </a>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Projects;
