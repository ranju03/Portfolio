import { motion } from "framer-motion";
import SplitText from "./SplitText";
import ProfileCard from "./ProfileCard";
import { personalInfo, heroConfig } from "../data/portfolioData.jsx";


const Hero = () => {
    const handleAnimationComplete = () => {
        console.log('All letters have animated!');
    };

    // Animation Variants
    const leftVariant = {
        hidden: { opacity: 0, x: -100 },
        visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.8, ease: "easeOut", staggerChildren: 0.2 }
        }
    };

    const rightVariant = {
        hidden: { opacity: 0, x: 100 },
        visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.8, ease: "easeOut", delay: 0.2 }
        }
    };

    const textItem = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    };

    // Button styles based on variant
    const getButtonStyle = (variant) => {
        if (variant === "primary") {
            return {
                textDecoration: "none",
                padding: "15px 35px",
                border: "1px solid #10B981",
                borderRadius: "50px",
                color: "#fff",
                fontWeight: "600",
                fontSize: "1.1rem",
                letterSpacing: "1px",
                background: "rgba(16, 185, 129, 0.1)",
                boxShadow: "0 0 20px rgba(16, 185, 129, 0.2)",
                display: "inline-block"
            };
        }
        return {
            textDecoration: "none",
            padding: "15px 35px",
            border: "1px solid rgba(255, 255, 255, 0.3)",
            borderRadius: "50px",
            color: "#fff",
            fontWeight: "600",
            fontSize: "0.9rem",
            letterSpacing: "1px",
            display: "inline-block",
            background: "transparent"
        };
    };

    const getHoverStyle = (variant) => {
        if (variant === "primary") {
            return { scale: 1.05, backgroundColor: "#10B981", color: "#000" };
        }
        return { scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.1)", borderColor: "#fff" };
    };

    return (
        <section
            id="home"
            style={{
                minHeight: "100vh",
                background: "transparent",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
                padding: "100px 20px",
                overflow: "hidden"
            }}
        >


            <div className="container" style={{ width: "100%", maxWidth: "1200px", zIndex: 1, display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "50px" }}>

                {/* Left Content */}
                <motion.div
                    variants={leftVariant}
                    initial="hidden"
                    animate="visible"
                    style={{ flex: "1 1 500px" }}
                >
                    <motion.div variants={textItem} style={{
                        fontSize: "clamp(4rem, 6vw, 6rem)",
                        lineHeight: "1.1",
                        marginBottom: "10px",
                        fontWeight: "700"
                    }}>
                        <SplitText
                            text={personalInfo.name}
                            className="animate-text"
                            delay={heroConfig.splitTextConfig.delay}
                            duration={heroConfig.splitTextConfig.duration}
                            ease={heroConfig.splitTextConfig.ease}
                            splitType={heroConfig.splitTextConfig.splitType}
                            from={heroConfig.splitTextConfig.from}
                            to={heroConfig.splitTextConfig.to}
                            threshold={heroConfig.splitTextConfig.threshold}
                            rootMargin={heroConfig.splitTextConfig.rootMargin}
                            textAlign="left"
                            onLetterAnimationComplete={handleAnimationComplete}
                            showCallback={false}
                        />
                    </motion.div>

                    <motion.h3 variants={textItem} className="animate-text" style={{
                        fontSize: "1.3rem",
                        letterSpacing: "3px",
                        marginBottom: "30px",
                        textTransform: "uppercase",
                        fontFamily: "var(--font-display)",
                        fontWeight: "600"
                    }}>
                        {heroConfig.subtitle}
                    </motion.h3>

                    <motion.p variants={textItem} style={{
                        color: "#d4d4d4",
                        fontSize: "1.3rem",
                        lineHeight: "1.6",
                        maxWidth: "500px",
                        marginBottom: "40px"
                    }}>
                        {personalInfo.bio}
                    </motion.p>

                    <motion.div variants={textItem} style={{ display: "flex", gap: "20px", marginTop: "10px" }}>
                        {heroConfig.ctaButtons.map((btn, index) => (
                            <motion.a
                                key={index}
                                href={btn.href}
                                whileHover={getHoverStyle(btn.variant)}
                                whileTap={{ scale: 0.95 }}
                                style={getButtonStyle(btn.variant)}
                            >
                                {btn.text}
                            </motion.a>
                        ))}
                    </motion.div>
                </motion.div>

                {/* Right - ProfileCard */}
                <motion.div
                    variants={rightVariant}
                    initial="hidden"
                    animate="visible"
                    style={{ flex: "0 1 400px", display: "flex", justifyContent: "center" }}
                >
                    <ProfileCard
                        name={personalInfo.name}
                        title={heroConfig.subtitle}
                        handle="ranju03"
                        status="Online"
                        contactText="Contact Me"
                        avatarUrl={personalInfo.profileImage}
                        showUserInfo={true}
                        enableTilt={true}
                        enableMobileTilt={false}
                        onContactClick={() => {
                            document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        behindGlowColor="rgba(16, 185, 129, 0.67)"
                        behindGlowEnabled
                        innerGradient="linear-gradient(145deg, #0a2e1f8c 0%, #10B98144 100%)"
                    />
                </motion.div>

            </div>
        </section>
    );
};

export default Hero;
