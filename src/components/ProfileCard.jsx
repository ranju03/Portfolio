import { useRef, useEffect } from "react";
import gsap from "gsap";

const ProfileCard = ({
    name = "Ranjith",
    title = "AI Engineer & Vibe Coder",
    handle = "ranju03",
    status = "Online",
    contactText = "Contact Me",
    avatarUrl = "/me.jpeg",
    showUserInfo = true,
    enableTilt = true,
    enableMobileTilt = false,
    onContactClick = () => { },
    behindGlowColor = "rgba(16, 185, 129, 0.67)",
    iconUrl = "",
    behindGlowEnabled = true,
    innerGradient = "linear-gradient(145deg, #0a2e1f8c 0%, #10B98144 100%)",
}) => {
    const cardRef = useRef(null);
    const glowRef = useRef(null);
    const contentRef = useRef(null);

    // Entrance animation
    useEffect(() => {
        if (!contentRef.current) return;

        const elements = contentRef.current.querySelectorAll(".profile-animate");
        gsap.fromTo(
            elements,
            { opacity: 0, y: 20 },
            {
                opacity: 1,
                y: 0,
                duration: 0.6,
                stagger: 0.1,
                ease: "power3.out",
                delay: 0.3,
            }
        );
    }, []);

    const handleMouseMove = (e) => {
        if (!enableTilt || !cardRef.current) return;

        const isMobile = window.innerWidth < 768;
        if (isMobile && !enableMobileTilt) return;

        const rect = cardRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const mouseX = e.clientX - centerX;
        const mouseY = e.clientY - centerY;

        const rotateX = (-mouseY / (rect.height / 2)) * 10;
        const rotateY = (mouseX / (rect.width / 2)) * 10;

        gsap.to(cardRef.current, {
            rotateX,
            rotateY,
            duration: 0.4,
            ease: "power2.out",
            transformPerspective: 800,
        });

        if (glowRef.current && behindGlowEnabled) {
            gsap.to(glowRef.current, {
                x: mouseX * 0.15,
                y: mouseY * 0.15,
                duration: 0.4,
                ease: "power2.out",
            });
        }
    };

    const handleMouseLeave = () => {
        if (!cardRef.current) return;

        gsap.to(cardRef.current, {
            rotateX: 0,
            rotateY: 0,
            duration: 0.6,
            ease: "elastic.out(1, 0.5)",
        });

        if (glowRef.current) {
            gsap.to(glowRef.current, {
                x: 0,
                y: 0,
                duration: 0.6,
                ease: "power2.out",
            });
        }
    };

    return (
        <div
            style={{
                position: "relative",
                width: "350px",
                height: "480px",
                perspective: "800px",
            }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            {/* Behind Glow */}
            {behindGlowEnabled && (
                <div
                    ref={glowRef}
                    style={{
                        position: "absolute",
                        top: "10%",
                        left: "10%",
                        width: "80%",
                        height: "80%",
                        borderRadius: "30px",
                        background: behindGlowColor,
                        filter: "blur(60px)",
                        zIndex: 0,
                        opacity: 0.6,
                    }}
                />
            )}

            {/* Main Card */}
            <div
                ref={cardRef}
                style={{
                    position: "relative",
                    width: "100%",
                    height: "100%",
                    borderRadius: "28px",
                    overflow: "hidden",
                    transformStyle: "preserve-3d",
                    willChange: "transform",
                    zIndex: 1,
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    boxShadow: "0 25px 50px rgba(0, 0, 0, 0.4)",
                }}
            >
                {/* Background Pattern */}
                {iconUrl && (
                    <div
                        style={{
                            position: "absolute",
                            top: 0,
                            left: 0,
                            width: "100%",
                            height: "100%",
                            backgroundImage: `url(${iconUrl})`,
                            backgroundSize: "60px",
                            backgroundRepeat: "repeat",
                            opacity: 0.04,
                            zIndex: 0,
                        }}
                    />
                )}

                {/* Inner Gradient */}
                <div
                    style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: "100%",
                        background: innerGradient,
                        zIndex: 1,
                    }}
                />

                {/* Dark Base */}
                <div
                    style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: "100%",
                        background: "linear-gradient(180deg, rgba(10,10,15,0.3) 0%, rgba(10,10,15,0.95) 100%)",
                        zIndex: 2,
                    }}
                />

                {/* Content */}
                <div
                    ref={contentRef}
                    style={{
                        position: "relative",
                        zIndex: 3,
                        width: "100%",
                        height: "100%",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        padding: "30px",
                        gap: "16px",
                    }}
                >
                    {/* Status Badge */}
                    <div
                        className="profile-animate"
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            padding: "6px 14px",
                            borderRadius: "50px",
                            background: "rgba(16, 185, 129, 0.15)",
                            border: "1px solid rgba(16, 185, 129, 0.3)",
                            marginBottom: "8px",
                        }}
                    >
                        <div
                            style={{
                                width: "8px",
                                height: "8px",
                                borderRadius: "50%",
                                background: "#10B981",
                                boxShadow: "0 0 8px #10B981",
                                animation: "pulse-dot 2s ease-in-out infinite",
                            }}
                        />
                        <span
                            style={{
                                fontSize: "0.75rem",
                                fontWeight: "600",
                                color: "#10B981",
                                letterSpacing: "0.5px",
                                fontFamily: "'Space Grotesk', sans-serif",
                            }}
                        >
                            {status}
                        </span>
                    </div>

                    {/* Avatar */}
                    <div
                        className="profile-animate"
                        style={{
                            width: "120px",
                            height: "120px",
                            borderRadius: "50%",
                            overflow: "hidden",
                            border: "3px solid rgba(16, 185, 129, 0.4)",
                            boxShadow: "0 0 30px rgba(16, 185, 129, 0.2)",
                        }}
                    >
                        <img
                            src={avatarUrl}
                            alt={name}
                            style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                            }}
                        />
                    </div>

                    {/* Name */}
                    <h3
                        className="profile-animate"
                        style={{
                            fontSize: "2rem",
                            fontWeight: "700",
                            color: "#fff",
                            margin: 0,
                            fontFamily: "'Space Grotesk', sans-serif",
                            letterSpacing: "0.5px",
                        }}
                    >
                        {name}
                    </h3>

                    {/* Title */}
                    <p
                        className="profile-animate"
                        style={{
                            fontSize: "1.1rem",
                            color: "#d4d4d4",
                            margin: 0,
                            fontWeight: "500",
                            letterSpacing: "0.3px",
                        }}
                    >
                        {title}
                    </p>

                    {/* Handle */}
                    {showUserInfo && (
                        <p
                            className="profile-animate"
                            style={{
                                fontSize: "1rem",
                                color: "#10B981",
                                margin: 0,
                                fontWeight: "600",
                                fontFamily: "'Space Grotesk', sans-serif",
                            }}
                        >
                            @{handle}
                        </p>
                    )}

                    {/* Divider */}
                    <div
                        className="profile-animate"
                        style={{
                            width: "60%",
                            height: "1px",
                            background: "linear-gradient(90deg, transparent, rgba(16, 185, 129, 0.3), transparent)",
                            margin: "8px 0",
                        }}
                    />

                    {/* Contact Button */}
                    <button
                        className="profile-animate"
                        onClick={onContactClick}
                        style={{
                            padding: "12px 32px",
                            borderRadius: "50px",
                            border: "1px solid rgba(16, 185, 129, 0.4)",
                            background: "rgba(16, 185, 129, 0.1)",
                            color: "#fff",
                            fontWeight: "600",
                            fontSize: "1.05rem",
                            cursor: "pointer",
                            fontFamily: "'Space Grotesk', sans-serif",
                            letterSpacing: "0.5px",
                            transition: "all 0.3s ease",
                            marginTop: "4px",
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.background = "#10B981";
                            e.currentTarget.style.color = "#000";
                            e.currentTarget.style.boxShadow = "0 0 25px rgba(16, 185, 129, 0.4)";
                            e.currentTarget.style.transform = "scale(1.05)";
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.background = "rgba(16, 185, 129, 0.1)";
                            e.currentTarget.style.color = "#fff";
                            e.currentTarget.style.boxShadow = "none";
                            e.currentTarget.style.transform = "scale(1)";
                        }}
                    >
                        {contactText}
                    </button>
                </div>

                {/* Shimmer Effect */}
                <div
                    style={{
                        position: "absolute",
                        top: 0,
                        left: "-100%",
                        width: "100%",
                        height: "100%",
                        background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.03), transparent)",
                        animation: "shimmer 4s ease-in-out infinite",
                        zIndex: 4,
                        pointerEvents: "none",
                    }}
                />
            </div>

            {/* Keyframe Animations */}
            <style>{`
                @keyframes pulse-dot {
                    0%, 100% { opacity: 1; transform: scale(1); }
                    50% { opacity: 0.5; transform: scale(0.8); }
                }
                @keyframes shimmer {
                    0% { left: -100%; }
                    50% { left: 100%; }
                    100% { left: 100%; }
                }
            `}</style>
        </div>
    );
};

export default ProfileCard;
