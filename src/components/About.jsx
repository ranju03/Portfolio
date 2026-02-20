import React from "react";
import { motion } from "framer-motion";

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
                    <h2 style={{ fontSize: "2.5rem", marginBottom: "3rem", textAlign: "center" }}>
                        <span className="animate-text">About</span> <span className="text-gradient">Me</span>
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
                                src="/me.jpeg"
                                alt="Profile"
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
                            <p style={{ fontSize: "1.1rem", marginBottom: "1.5rem", color: "var(--text-secondary)" }}>
                                I am an engineering graduate with a <strong className="animate-text">B.Tech in Artificial Intelligence and Data Science</strong>, driven by a passion for building intelligent and user-centric technology solutions. My academic foundation is rooted in <strong className="animate-text">Machine Learning</strong> and data-driven problem solving, which I apply to create practical, AI-powered applications.
                            </p>

                            <p style={{ fontSize: "1.1rem", marginBottom: "1.5rem", color: "var(--text-secondary)" }}>
                                My experience spans the full development lifecycle—from <strong className="animate-text">problem analysis and system design</strong> to <strong className="animate-text">deployment and technical documentation</strong>. I thrive in environments where technical accuracy meets creative development.
                            </p>

                            <p style={{ fontSize: "1.1rem", marginBottom: "0", color: "var(--text-secondary)" }}>
                                My mission is to simplify technology through <strong className="animate-text">"Vibe Coding"</strong>—merging intuitive design with intelligent automation to make digital workflows accessible and guiding.
                            </p>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
