import { useRef, useState, useEffect, useCallback } from "react";
import gsap from "gsap";

const BubbleMenu = ({
    logo = <span style={{ fontWeight: 700 }}>RB</span>,
    items = [],
    menuAriaLabel = "Toggle navigation",
    menuBg = "#ffffff",
    menuContentColor = "#111111",
    useFixedPosition = false,
    animationEase = "back.out(1.5)",
    animationDuration = 0.5,
    staggerDelay = 0.12,
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef(null);
    const itemsRef = useRef([]);
    const overlayRef = useRef(null);
    const menuBtnRef = useRef(null);

    const toggleMenu = useCallback(() => {
        setIsOpen((prev) => !prev);
    }, []);

    // Animate menu open/close
    useEffect(() => {
        if (!menuRef.current) return;

        const menuItems = itemsRef.current.filter(Boolean);

        if (isOpen) {
            // Show overlay
            gsap.to(overlayRef.current, {
                opacity: 1,
                duration: 0.3,
                pointerEvents: "auto",
            });

            // Animate menu container
            gsap.to(menuRef.current, {
                scale: 1,
                opacity: 1,
                duration: animationDuration,
                ease: animationEase,
            });

            // Stagger animate items
            gsap.fromTo(
                menuItems,
                { scale: 0, opacity: 0, y: 20 },
                {
                    scale: 1,
                    opacity: 1,
                    y: 0,
                    duration: animationDuration,
                    ease: animationEase,
                    stagger: staggerDelay,
                }
            );

            // Rotate the button
            gsap.to(menuBtnRef.current, {
                rotation: 90,
                duration: 0.3,
                ease: "power2.out",
            });
        } else {
            // Hide overlay
            gsap.to(overlayRef.current, {
                opacity: 0,
                duration: 0.3,
                pointerEvents: "none",
            });

            // Animate items out
            gsap.to(menuItems, {
                scale: 0,
                opacity: 0,
                y: 20,
                duration: 0.3,
                ease: "power2.in",
                stagger: 0.05,
            });

            // Animate menu container
            gsap.to(menuRef.current, {
                scale: 0,
                opacity: 0,
                duration: 0.3,
                ease: "power2.in",
                delay: 0.1,
            });

            // Reset button rotation
            gsap.to(menuBtnRef.current, {
                rotation: 0,
                duration: 0.3,
                ease: "power2.out",
            });
        }
    }, [isOpen, animationDuration, animationEase, staggerDelay]);

    // Initial state - menu hidden
    useEffect(() => {
        if (menuRef.current) {
            gsap.set(menuRef.current, { scale: 0, opacity: 0 });
        }
        if (overlayRef.current) {
            gsap.set(overlayRef.current, { opacity: 0, pointerEvents: "none" });
        }
    }, []);

    const handleItemClick = (href) => {
        setIsOpen(false);
        // Smooth scroll after animation closes
        setTimeout(() => {
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: "smooth" });
            }
        }, 400);
    };

    return (
        <>
            {/* Overlay */}
            <div
                ref={overlayRef}
                onClick={() => setIsOpen(false)}
                style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    width: "100vw",
                    height: "100vh",
                    background: "rgba(0, 0, 0, 0.5)",
                    backdropFilter: "blur(4px)",
                    zIndex: 998,
                    opacity: 0,
                    pointerEvents: "none",
                }}
            />

            {/* Menu Container - Fixed Top Right */}
            <div
                style={{
                    position: useFixedPosition ? "fixed" : "fixed",
                    top: "20px",
                    right: "20px",
                    zIndex: 1000,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-end",
                    gap: "12px",
                }}
            >
                {/* Toggle Button */}
                <button
                    ref={menuBtnRef}
                    onClick={toggleMenu}
                    aria-label={menuAriaLabel}
                    style={{
                        width: "56px",
                        height: "56px",
                        borderRadius: "50%",
                        border: "none",
                        background: menuBg,
                        color: menuContentColor,
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "1.2rem",
                        boxShadow: "0 4px 20px rgba(0, 0, 0, 0.3), 0 0 0 2px rgba(255,255,255,0.1)",
                        transition: "box-shadow 0.3s ease",
                        zIndex: 1001,
                        position: "relative",
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.boxShadow = "0 6px 30px rgba(0, 0, 0, 0.4), 0 0 0 2px rgba(255,255,255,0.2)";
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.3), 0 0 0 2px rgba(255,255,255,0.1)";
                    }}
                >
                    {isOpen ? (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={menuContentColor} strokeWidth="2.5" strokeLinecap="round">
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                    ) : (
                        logo
                    )}
                </button>

                {/* Bubble Menu Items */}
                <div
                    ref={menuRef}
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "flex-end",
                        gap: "10px",
                        transformOrigin: "top right",
                    }}
                >
                    {items.map((item, index) => (
                        <a
                            key={index}
                            ref={(el) => (itemsRef.current[index] = el)}
                            href={item.href}
                            aria-label={item.ariaLabel}
                            onClick={(e) => {
                                e.preventDefault();
                                handleItemClick(item.href);
                            }}
                            style={{
                                display: "inline-block",
                                padding: "12px 24px",
                                borderRadius: "50px",
                                background: menuBg,
                                color: menuContentColor,
                                textDecoration: "none",
                                fontWeight: "600",
                                fontSize: "0.95rem",
                                fontFamily: "'Space Grotesk', sans-serif",
                                letterSpacing: "0.5px",
                                textTransform: "lowercase",
                                boxShadow: "0 4px 15px rgba(0, 0, 0, 0.2)",
                                transform: `rotate(${item.rotation || 0}deg)`,
                                transition: "background 0.3s ease, color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease",
                                cursor: "pointer",
                                whiteSpace: "nowrap",
                            }}
                            onMouseEnter={(e) => {
                                const hover = item.hoverStyles || {};
                                e.currentTarget.style.background = hover.bgColor || menuBg;
                                e.currentTarget.style.color = hover.textColor || menuContentColor;
                                e.currentTarget.style.transform = `rotate(0deg) scale(1.1)`;
                                e.currentTarget.style.boxShadow = `0 6px 25px ${hover.bgColor || "rgba(0,0,0,0.3)"}40`;
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.background = menuBg;
                                e.currentTarget.style.color = menuContentColor;
                                e.currentTarget.style.transform = `rotate(${item.rotation || 0}deg) scale(1)`;
                                e.currentTarget.style.boxShadow = "0 4px 15px rgba(0, 0, 0, 0.2)";
                            }}
                        >
                            {item.label}
                        </a>
                    ))}
                </div>
            </div>
        </>
    );
};

export default BubbleMenu;
