import React, { useState } from "react";
import { motion } from "framer-motion";
import { contactConfig } from "../data/portfolioData.jsx";

const Contact = () => {
    // Build initial form state from config
    const initialState = {};
    contactConfig.formFields.forEach(field => {
        initialState[field.name] = "";
    });
    const [formData, setFormData] = useState(initialState);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`Thank you, ${formData.name}! Your message has been sent.`);
        setFormData(initialState);
    };

    const inputStyle = {
        padding: "15px",
        background: "rgba(255,255,255,0.05)",
        border: "1px solid rgba(255,255,255,0.1)",
        color: "white",
        borderRadius: "5px",
        fontSize: "1.15rem",
        outline: "none",
        transition: "all 0.3s"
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
                    <h2 style={{ fontSize: "3.2rem", marginBottom: "1rem" }}>
                        <span className="animate-text">{contactConfig.title.main}</span> <span className="text-gradient">{contactConfig.title.accent}</span>
                    </h2>
                    <p style={{ color: "var(--text-secondary)", marginBottom: "3rem", fontSize: "1.2rem" }}>
                        {contactConfig.subtitle}
                    </p>

                    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                        {contactConfig.formFields.map((field) => {
                            if (field.type === "textarea") {
                                return (
                                    <motion.textarea
                                        key={field.name}
                                        whileFocus={{ scale: 1.02, borderColor: "#00e5ff" }}
                                        name={field.name}
                                        placeholder={field.placeholder}
                                        rows={field.rows || 5}
                                        value={formData[field.name]}
                                        onChange={handleChange}
                                        required={field.required}
                                        style={{ ...inputStyle, resize: "none" }}
                                    ></motion.textarea>
                                );
                            }
                            return (
                                <motion.input
                                    key={field.name}
                                    whileFocus={{ scale: 1.02, borderColor: "#00e5ff" }}
                                    type={field.type}
                                    name={field.name}
                                    placeholder={field.placeholder}
                                    value={formData[field.name]}
                                    onChange={handleChange}
                                    required={field.required}
                                    style={inputStyle}
                                />
                            );
                        })}
                        <motion.button
                            type="submit"
                            whileHover={{ scale: 1.05, backgroundColor: "#00e5ff", color: "#000" }}
                            whileTap={{ scale: 0.95 }}
                            style={{ padding: "15px 30px", background: "var(--accent-gradient)", color: "black", fontWeight: "bold", border: "none", borderRadius: "5px", cursor: "pointer" }}
                        >
                            {contactConfig.submitText}
                        </motion.button>
                    </form>
                </motion.div>
            </div>


        </section>
    );
};

export default Contact;
