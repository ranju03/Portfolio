import React from "react";
import { motion } from "framer-motion";
import { personalInfo, aboutConfig } from "../data/portfolioData.jsx";

const About = () => {
    return (
        <section id="about" className="section" style={{ background: "rgba(255,255,255,0.02)" }}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    viewport={{ once: false, amount: 0.2 }}
                    style={{ maxWidth: "1200px", margin: "0 auto" }}
                >
                    <h2 style={{ fontSize: "3.2rem", marginBottom: "3rem", textAlign: "center" }}>
                        <span className="animate-text">{aboutConfig.title.main}</span> <span className="text-gradient">{aboutConfig.title.accent}</span>
                    </h2>

                    <div
                        style={{
                            background: "rgba(255,255,255,0.03)",
                            padding: "40px",
                            borderRadius: "20px",
                            border: "1px solid rgba(255,255,255,0.05)",
                            backdropFilter: "blur(10px)",
                            display: "flex",
                            flexDirection: "row",
                            gap: "40px",
                            alignItems: "center",
                            flexWrap: "wrap",
                            justifyContent: "center",
                            overflow: "hidden"
                        }}
                    >
                        {/* Profile Image Container - Slide from Left */}
                        <motion.div
                            initial={{ x: -100, opacity: 0 }}
                            whileInView={{ x: 0, opacity: 1 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            viewport={{ once: true }}
                            style={{ flex: "1 1 300px", display: "flex", justifyContent: "center" }}
                        >
                            <img
                                src={personalInfo.profileImage}
                                alt={personalInfo.profileImageAlt}
                                style={{
                                    width: "100%",
                                    maxWidth: "300px",
                                    height: "auto",
                                    borderRadius: "20px",
                                    border: "2px solid var(--accent-cyan)",
                                    boxShadow: "0 0 20px rgba(0, 229, 255, 0.2)"
                                }}
                            />
                        </motion.div>

                        {/* Text Content - Slide from Right */}
                        <motion.div
                            initial={{ x: 100, opacity: 0 }}
                            whileInView={{ x: 0, opacity: 1 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            viewport={{ once: true }}
                            style={{ flex: "2 1 400px", textAlign: "left" }}
                        >
                            {aboutConfig.paragraphs.map((paragraph, index) => (
                                <p key={index} style={{
                                    fontSize: "1.3rem",
                                    marginBottom: index < aboutConfig.paragraphs.length - 1 ? "1.5rem" : "0",
                                    color: "var(--text-secondary)"
                                }}>
                                    {paragraph}
                                </p>
                            ))}
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
