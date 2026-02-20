import { useRef, useEffect, useCallback } from "react";

const LetterGlitch = ({
    glitchSpeed = 50,
    centerVignette = true,
    outerVignette = false,
    smooth = true,
    glitchColors = ["#10B981", "#059669", "#34D399"],
    fontSize = 16,
    charset = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*<>[]{}|/\\",
}) => {
    const canvasRef = useRef(null);
    const animationRef = useRef(null);
    const gridRef = useRef([]);
    const lastUpdateRef = useRef(0);

    const getRandomChar = useCallback(() => {
        return charset[Math.floor(Math.random() * charset.length)];
    }, [charset]);

    const getRandomColor = useCallback(() => {
        return glitchColors[Math.floor(Math.random() * glitchColors.length)];
    }, [glitchColors]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        let cols, rows;

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            cols = Math.floor(canvas.width / fontSize);
            rows = Math.floor(canvas.height / fontSize);

            // Initialize grid
            gridRef.current = [];
            for (let y = 0; y < rows; y++) {
                const row = [];
                for (let x = 0; x < cols; x++) {
                    row.push({
                        char: getRandomChar(),
                        color: getRandomColor(),
                        opacity: Math.random() * 0.4 + 0.05,
                        targetOpacity: Math.random() * 0.4 + 0.05,
                        glitching: false,
                    });
                }
                gridRef.current.push(row);
            }
        };

        resize();
        window.addEventListener("resize", resize);

        const draw = (timestamp) => {
            if (!ctx) return;

            const elapsed = timestamp - lastUpdateRef.current;

            // Update glitch cells
            if (elapsed > glitchSpeed) {
                lastUpdateRef.current = timestamp;

                // Randomly glitch some cells
                const glitchCount = Math.floor((cols * rows) * 0.06);
                for (let i = 0; i < glitchCount; i++) {
                    const rx = Math.floor(Math.random() * cols);
                    const ry = Math.floor(Math.random() * rows);
                    if (gridRef.current[ry] && gridRef.current[ry][rx]) {
                        const cell = gridRef.current[ry][rx];
                        cell.char = getRandomChar();
                        cell.color = getRandomColor();
                        cell.targetOpacity = Math.random() * 0.5 + 0.15;
                        cell.glitching = true;

                        // Sometimes create a burst
                        if (Math.random() < 0.2) {
                            for (let dx = -2; dx <= 2; dx++) {
                                for (let dy = -1; dy <= 1; dy++) {
                                    const nx = rx + dx;
                                    const ny = ry + dy;
                                    if (gridRef.current[ny] && gridRef.current[ny][nx]) {
                                        gridRef.current[ny][nx].char = getRandomChar();
                                        gridRef.current[ny][nx].targetOpacity = Math.random() * 0.5 + 0.1;
                                        gridRef.current[ny][nx].glitching = true;
                                    }
                                }
                            }
                        }
                    }
                }
            }

            // Clear
            ctx.fillStyle = "rgba(10, 10, 10, 0.95)";
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // Draw grid
            ctx.font = `${fontSize}px 'Space Grotesk', monospace`;
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";

            for (let y = 0; y < (gridRef.current.length || 0); y++) {
                for (let x = 0; x < (gridRef.current[y]?.length || 0); x++) {
                    const cell = gridRef.current[y][x];

                    // Smooth opacity transition
                    if (smooth) {
                        const diff = cell.targetOpacity - cell.opacity;
                        cell.opacity += diff * 0.08;
                    } else {
                        cell.opacity = cell.targetOpacity;
                    }

                    // Fade back slowly
                    if (!cell.glitching) {
                        cell.targetOpacity *= 0.995;
                        if (cell.targetOpacity < 0.05) {
                            cell.targetOpacity = 0.05;
                        }
                    }
                    cell.glitching = false;

                    if (cell.opacity > 0.01) {
                        ctx.fillStyle = cell.color;
                        ctx.globalAlpha = cell.opacity;
                        ctx.fillText(
                            cell.char,
                            x * fontSize + fontSize / 2,
                            y * fontSize + fontSize / 2
                        );
                    }
                }
            }

            ctx.globalAlpha = 1;

            // Center vignette
            if (centerVignette) {
                const gradient = ctx.createRadialGradient(
                    canvas.width / 2,
                    canvas.height / 2,
                    0,
                    canvas.width / 2,
                    canvas.height / 2,
                    Math.max(canvas.width, canvas.height) * 0.5
                );
                gradient.addColorStop(0, "rgba(10, 10, 10, 0.15)");
                gradient.addColorStop(0.5, "rgba(10, 10, 10, 0.05)");
                gradient.addColorStop(1, "transparent");
                ctx.fillStyle = gradient;
                ctx.fillRect(0, 0, canvas.width, canvas.height);
            }

            // Outer vignette
            if (outerVignette) {
                const gradient = ctx.createRadialGradient(
                    canvas.width / 2,
                    canvas.height / 2,
                    canvas.width * 0.3,
                    canvas.width / 2,
                    canvas.height / 2,
                    Math.max(canvas.width, canvas.height) * 0.7
                );
                gradient.addColorStop(0, "transparent");
                gradient.addColorStop(1, "rgba(10, 10, 10, 0.8)");
                ctx.fillStyle = gradient;
                ctx.fillRect(0, 0, canvas.width, canvas.height);
            }

            animationRef.current = requestAnimationFrame(draw);
        };

        animationRef.current = requestAnimationFrame(draw);

        return () => {
            window.removeEventListener("resize", resize);
            if (animationRef.current) {
                cancelAnimationFrame(animationRef.current);
            }
        };
    }, [glitchSpeed, centerVignette, outerVignette, smooth, fontSize, getRandomChar, getRandomColor]);

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                zIndex: 0,
                pointerEvents: "none",
            }}
        />
    );
};

export default LetterGlitch;
