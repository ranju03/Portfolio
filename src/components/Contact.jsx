import React, { useState } from "react";
import { motion } from "framer-motion";

const Contact = () => {
    const [formData, setFormData] = useState({ name: "", email: "", message: "" });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate form submission
        alert(`Thank you, ${formData.name}! Your message has been sent.`);
        setFormData({ name: "", email: "", message: "" });
    };

    return (
        <section id="contact" className="section" style={{ position: "relative" }}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    viewport={{ once: false, amount: 0.3 }}
                    style={{ maxWidth: "600px", margin: "0 auto", textAlign: "center" }}
                >
                    <h2 style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>
                        <span className="animate-text">Get In</span> <span className="text-gradient">Touch</span>
                    </h2>
                    <p style={{ color: "var(--text-secondary)", marginBottom: "3rem" }}>
                        Currently looking for new opportunities, my inbox is always open. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                    </p>

                    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                        <motion.input
                            whileFocus={{ scale: 1.02, borderColor: "#00e5ff" }}
                            type="text"
                            name="name"
                            placeholder="Name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            style={{ padding: "15px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "white", borderRadius: "5px", fontSize: "1rem", outline: "none", transition: "all 0.3s" }}
                        />
                        <motion.input
                            whileFocus={{ scale: 1.02, borderColor: "#00e5ff" }}
                            type="email"
                            name="email"
                            placeholder="Email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            style={{ padding: "15px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "white", borderRadius: "5px", fontSize: "1rem", outline: "none", transition: "all 0.3s" }}
                        />
                        <motion.textarea
                            whileFocus={{ scale: 1.02, borderColor: "#00e5ff" }}
                            name="message"
                            placeholder="Message"
                            rows="5"
                            value={formData.message}
                            onChange={handleChange}
                            required
                            style={{ padding: "15px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "white", borderRadius: "5px", fontSize: "1rem", resize: "none", outline: "none", transition: "all 0.3s" }}
                        ></motion.textarea>
                        <motion.button
                            type="submit"
                            whileHover={{ scale: 1.05, backgroundColor: "#00e5ff", color: "#000" }}
                            whileTap={{ scale: 0.95 }}
                            style={{ padding: "15px 30px", background: "var(--accent-gradient)", color: "black", fontWeight: "bold", border: "none", borderRadius: "5px", cursor: "pointer" }}
                        >
                            Send Message
                        </motion.button>
                    </form>
                </motion.div>
            </div>


        </section>
    );
};

export default Contact;
