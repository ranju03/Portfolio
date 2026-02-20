import { motion } from "framer-motion";
import { socialLinks } from "../data/portfolioData.jsx";

const SocialBar = () => {
    return (
        <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 1.2, ease: "easeOut" }}
            style={{
                position: "fixed",
                left: "25px",
                bottom: "0",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "20px",
                zIndex: 999,
            }}
        >
            {socialLinks.map((social, index) => {
                const IconComponent = social.icon;
                return (
                    <motion.a
                        key={index}
                        href={social.url}
                        target={social.url.startsWith("mailto") ? "_self" : "_blank"}
                        rel="noopener noreferrer"
                        aria-label={social.name}
                        title={social.name}
                        whileHover={{
                            scale: 1.3,
                            y: -3,
                            color: social.color,
                        }}
                        whileTap={{ scale: 0.9 }}
                        style={{
                            color: "#a3a3a3",
                            fontSize: "1.5rem",
                            textDecoration: "none",
                            transition: "color 0.3s ease",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                    >
                        <IconComponent />
                    </motion.a>
                );
            })}

            {/* Vertical Line */}
            <div
                style={{
                    width: "2px",
                    height: "90px",
                    background: "linear-gradient(to bottom, #10B981, transparent)",
                    borderRadius: "2px",
                }}
            />
        </motion.div>
    );
};

export default SocialBar;
