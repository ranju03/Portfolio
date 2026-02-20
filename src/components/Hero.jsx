import { motion } from "framer-motion";
import Tree3D from "./Tree3D";
import SplitText from "./SplitText";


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
            {/* Background Gradients */}
            <div style={{
                position: "absolute", width: "60vw", height: "60vw", background: "radial-gradient(circle, rgba(16, 185, 129, 0.05) 0%, rgba(0,0,0,0) 70%)", top: "-20%", left: "-10%", filter: "blur(100px)", zIndex: 0
            }}></div>
            <div style={{
                position: "absolute", width: "50vw", height: "50vw", background: "radial-gradient(circle, rgba(52, 211, 153, 0.05) 0%, rgba(0,0,0,0) 70%)", bottom: "-10%", right: "-10%", filter: "blur(100px)", zIndex: 0
            }}></div>

            {/* 3D Tree Animation */}
            <Tree3D />



            <div className="container" style={{ width: "100%", maxWidth: "1200px", zIndex: 1, display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "50px" }}>

                {/* Left Content */}
                <motion.div
                    variants={leftVariant}
                    initial="hidden"
                    animate="visible"
                    style={{ flex: "1 1 500px" }}
                >
                    <motion.h3 variants={textItem} className="animate-text" style={{
                        fontSize: "1rem",
                        letterSpacing: "3px",
                        marginBottom: "20px",
                        textTransform: "uppercase",
                        fontFamily: "var(--font-display)",
                        fontWeight: "600"
                    }}>
                        AI Engineer & Vibe Coder
                    </motion.h3>

                    <motion.div variants={textItem} style={{
                        fontSize: "clamp(3rem, 5vw, 4.5rem)",
                        lineHeight: "1.1",
                        marginBottom: "30px",
                        fontWeight: "700"
                    }}>
                        <SplitText
                            text="RANJITH"
                            className="animate-text"
                            delay={50}
                            duration={1.25}
                            ease="power3.out"
                            splitType="chars"
                            from={{ opacity: 0, y: 40 }}
                            to={{ opacity: 1, y: 0 }}
                            threshold={0.1}
                            rootMargin="-100px"
                            textAlign="left"
                            onLetterAnimationComplete={handleAnimationComplete}
                            showCallback={false}
                        />
                    </motion.div>

                    <motion.p variants={textItem} style={{
                        color: "#a3a3a3",
                        fontSize: "1.1rem",
                        lineHeight: "1.6",
                        maxWidth: "500px",
                        marginBottom: "40px"
                    }}>
                        I build practical, scalable AI systems—including LLM-powered applications and distributed sensor networks—by blending applied engineering with rapid, intuitive Vibe Coding. My focus is on creating intelligent products that simplify complex technical workflows and deliver seamless user experiences.
                    </motion.p>

                    <motion.div variants={textItem} style={{ display: "flex", gap: "20px", marginTop: "10px" }}>
                        <motion.a
                            href="#projects"
                            whileHover={{ scale: 1.05, backgroundColor: "#10B981", color: "#000" }}
                            whileTap={{ scale: 0.95 }}
                            style={{
                                textDecoration: "none",
                                padding: "15px 35px",
                                border: "1px solid #10B981",
                                borderRadius: "50px",
                                color: "#fff",
                                fontWeight: "600",
                                fontSize: "0.9rem",
                                letterSpacing: "1px",
                                background: "rgba(16, 185, 129, 0.1)",
                                boxShadow: "0 0 20px rgba(16, 185, 129, 0.2)",
                                display: "inline-block"
                            }}
                        >
                            VIEW MY WORK
                        </motion.a>

                        <motion.a
                            href="#contact"
                            whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.1)", borderColor: "#fff" }}
                            whileTap={{ scale: 0.95 }}
                            style={{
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
                            }}
                        >
                            CONTACT ME
                        </motion.a>
                    </motion.div>
                </motion.div>

                {/* Right Phone Card Image */}
                <motion.div
                    variants={rightVariant}
                    initial="hidden"
                    animate="visible"
                    style={{ flex: "0 1 400px", display: "flex", justifyContent: "center" }}
                >
                    <div style={{
                        position: "relative",
                        width: "350px", // Fixed width to match aspect ratio in image
                        height: "450px",
                        borderRadius: "30px",
                        overflow: "hidden",
                        boxShadow: "0 20px 50px rgba(0,0,0,0.5)"
                    }}>
                        <img
                            src="/me.jpeg"
                            alt="Profile"
                            style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                            }}
                        />

                        {/* Overlay Gradient at Bottom */}
                        <div style={{
                            position: "absolute",
                            bottom: "0",
                            left: "0",
                            width: "100%",
                            height: "40%",
                            background: "linear-gradient(to top, rgba(0,0,0,0.9), transparent)",
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "flex-end",
                            padding: "30px"
                        }}>
                            <h4 style={{ color: "#fff", fontSize: "1.5rem", marginBottom: "5px" }}>RANJITH</h4>
                            <p style={{ color: "#10B981", fontSize: "0.9rem", fontWeight: "600" }}>Vibe Coder</p>
                        </div>
                    </div>
                </motion.div>

            </div>
        </section>
    );
};

export default Hero;
