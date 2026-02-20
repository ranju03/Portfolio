import { useRef, useState, useEffect } from "react";
import gsap from "gsap";

const TiltedCard = ({
    imageSrc = "",
    altText = "Card image",
    captionText = "",
    containerHeight = "300px",
    containerWidth = "300px",
    imageHeight = "300px",
    imageWidth = "300px",
    rotateAmplitude = 12,
    scaleOnHover = 1.05,
    showMobileWarning = false,
    showTooltip = false,
    displayOverlayContent = false,
    overlayContent = null,
    borderRadius = "20px",
}) => {
    const cardRef = useRef(null);
    const imageRef = useRef(null);
    const overlayRef = useRef(null);
    const tooltipRef = useRef(null);
    const glareRef = useRef(null);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const check = () => setIsMobile(window.innerWidth < 768);
        check();
        window.addEventListener("resize", check);
        return () => window.removeEventListener("resize", check);
    }, []);

    const handleMouseMove = (e) => {
        if (!cardRef.current) return;

        const rect = cardRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const mouseX = e.clientX - centerX;
        const mouseY = e.clientY - centerY;

        const rotateX = (-mouseY / (rect.height / 2)) * rotateAmplitude;
        const rotateY = (mouseX / (rect.width / 2)) * rotateAmplitude;

        // Glare position
        const glareX = ((e.clientX - rect.left) / rect.width) * 100;
        const glareY = ((e.clientY - rect.top) / rect.height) * 100;

        gsap.to(cardRef.current, {
            rotateX: rotateX,
            rotateY: rotateY,
            scale: scaleOnHover,
            duration: 0.3,
            ease: "power2.out",
            transformPerspective: 800,
        });

        if (glareRef.current) {
            gsap.to(glareRef.current, {
                opacity: 0.15,
                background: `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.4) 0%, transparent 60%)`,
                duration: 0.3,
            });
        }

        if (tooltipRef.current && showTooltip) {
            gsap.to(tooltipRef.current, {
                x: mouseX * 0.3,
                y: mouseY * 0.3 - 40,
                opacity: 1,
                duration: 0.3,
                ease: "power2.out",
            });
        }
    };

    const handleMouseLeave = () => {
        if (!cardRef.current) return;

        gsap.to(cardRef.current, {
            rotateX: 0,
            rotateY: 0,
            scale: 1,
            duration: 0.5,
            ease: "elastic.out(1, 0.5)",
        });

        if (glareRef.current) {
            gsap.to(glareRef.current, {
                opacity: 0,
                duration: 0.4,
            });
        }

        if (tooltipRef.current) {
            gsap.to(tooltipRef.current, {
                opacity: 0,
                duration: 0.3,
            });
        }
    };

    if (isMobile && showMobileWarning) {
        return (
            <div style={{
                width: containerWidth,
                height: containerHeight,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#a3a3a3",
                fontSize: "0.9rem",
                textAlign: "center",
            }}>
                <img
                    src={imageSrc}
                    alt={altText}
                    style={{
                        width: imageWidth,
                        height: imageHeight,
                        objectFit: "cover",
                        borderRadius,
                    }}
                />
            </div>
        );
    }

    return (
        <div
            style={{
                width: containerWidth,
                height: containerHeight,
                perspective: "800px",
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
            }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            {/* Tooltip */}
            {showTooltip && captionText && (
                <div
                    ref={tooltipRef}
                    style={{
                        position: "absolute",
                        top: "50%",
                        left: "50%",
                        transform: "translate(-50%, -50%)",
                        background: "rgba(0, 0, 0, 0.85)",
                        color: "#fff",
                        padding: "8px 16px",
                        borderRadius: "8px",
                        fontSize: "0.8rem",
                        fontWeight: "600",
                        fontFamily: "'Space Grotesk', sans-serif",
                        whiteSpace: "nowrap",
                        pointerEvents: "none",
                        opacity: 0,
                        zIndex: 10,
                        backdropFilter: "blur(4px)",
                        border: "1px solid rgba(255,255,255,0.1)",
                    }}
                >
                    {captionText}
                </div>
            )}

            {/* Card */}
            <div
                ref={cardRef}
                style={{
                    width: imageWidth,
                    height: imageHeight,
                    borderRadius,
                    overflow: "hidden",
                    position: "relative",
                    transformStyle: "preserve-3d",
                    boxShadow: "0 20px 50px rgba(0, 0, 0, 0.5), 0 0 30px rgba(16, 185, 129, 0.1)",
                    cursor: "pointer",
                    willChange: "transform",
                }}
            >
                {/* Image */}
                <img
                    ref={imageRef}
                    src={imageSrc}
                    alt={altText}
                    style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        display: "block",
                    }}
                />

                {/* Glare Effect */}
                <div
                    ref={glareRef}
                    style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: "100%",
                        opacity: 0,
                        pointerEvents: "none",
                        borderRadius,
                    }}
                />

                {/* Overlay Content */}
                {displayOverlayContent && overlayContent && (
                    <div
                        ref={overlayRef}
                        style={{
                            position: "absolute",
                            bottom: 0,
                            left: 0,
                            width: "100%",
                            background: "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 50%, transparent 100%)",
                            padding: "30px 20px 20px",
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "flex-end",
                            pointerEvents: "none",
                        }}
                    >
                        {overlayContent}
                    </div>
                )}

                {/* Border Glow */}
                <div
                    style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: "100%",
                        borderRadius,
                        border: "1px solid rgba(16, 185, 129, 0.15)",
                        pointerEvents: "none",
                    }}
                />
            </div>
        </div>
    );
};

export default TiltedCard;
