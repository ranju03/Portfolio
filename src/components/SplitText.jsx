import { useRef, useEffect, useState } from "react";
import gsap from "gsap";

const SplitText = ({
    text = "",
    className = "",
    delay = 50,
    duration = 1.25,
    ease = "power3.out",
    splitType = "chars",
    from = { opacity: 0, y: 40 },
    to = { opacity: 1, y: 0 },
    threshold = 0.1,
    rootMargin = "-100px",
    textAlign = "center",
    onLetterAnimationComplete,
    showCallback = false,
}) => {
    const containerRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);
    const [hasAnimated, setHasAnimated] = useState(false);

    // Intersection Observer to detect when element is in view
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !hasAnimated) {
                    setIsVisible(true);
                    setHasAnimated(true);
                }
            },
            { threshold, rootMargin }
        );

        if (containerRef.current) {
            observer.observe(containerRef.current);
        }

        return () => observer.disconnect();
    }, [threshold, rootMargin, hasAnimated]);

    // GSAP animation when visible
    useEffect(() => {
        if (!isVisible || !containerRef.current) return;

        const chars = containerRef.current.querySelectorAll(".split-char");

        gsap.set(chars, from);

        gsap.to(chars, {
            ...to,
            duration,
            ease,
            stagger: delay / 1000,
            onComplete: () => {
                if (onLetterAnimationComplete) {
                    onLetterAnimationComplete();
                }
            },
        });
    }, [isVisible, from, to, duration, ease, delay, onLetterAnimationComplete]);

    // Split text into characters or words
    const splitContent = () => {
        if (splitType === "chars") {
            return text.split("").map((char, i) => (
                <span
                    key={i}
                    className="split-char"
                    style={{
                        display: "inline-block",
                        opacity: 0,
                        whiteSpace: char === " " ? "pre" : "normal",
                    }}
                >
                    {char === " " ? "\u00A0" : char}
                </span>
            ));
        }

        // Split by words
        return text.split(" ").map((word, i) => (
            <span
                key={i}
                className="split-char"
                style={{
                    display: "inline-block",
                    opacity: 0,
                    marginRight: "0.3em",
                }}
            >
                {word}
            </span>
        ));
    };

    return (
        <div
            ref={containerRef}
            className={className}
            style={{ textAlign, overflow: "hidden" }}
        >
            {splitContent()}
            {showCallback && hasAnimated && isVisible && (
                <span
                    style={{
                        display: "block",
                        fontSize: "0.7rem",
                        color: "#10B981",
                        marginTop: "8px",
                        opacity: 0.7,
                    }}
                >
                    ✓ Animation complete
                </span>
            )}
        </div>
    );
};

export default SplitText;
