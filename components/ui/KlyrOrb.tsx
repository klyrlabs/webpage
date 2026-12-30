"use client";

import { useEffect, useRef } from "react";
import { Play } from "lucide-react";

export type KlyrOrbMode = "idle" | "listening" | "thinking" | "speaking";

export type KlyrOrbPalette = {
    highlight: string;
    primary: string;
    secondary: string;
    shadow: string;
    accent: string;
};

export type KlyrOrbPaletteName = "ember" | "aurora" | "ocean" | "rose";

const PALETTES: Record<KlyrOrbPaletteName, KlyrOrbPalette> = {
    ember: {
        highlight: "#FFD59A",
        primary: "#F15B35",
        secondary: "#C93420",
        shadow: "#601D20",
        accent: "#FF9A55",
    },
    aurora: {
        highlight: "#E5D7FF",
        primary: "#8B70E8",
        secondary: "#5847B7",
        shadow: "#29235F",
        accent: "#78C9F2",
    },
    ocean: {
        highlight: "#D2F3FA",
        primary: "#4B9FCE",
        secondary: "#28628F",
        shadow: "#172D59",
        accent: "#79D9D3",
    },
    rose: {
        highlight: "#FFE0E9",
        primary: "#D8759D",
        secondary: "#A94A78",
        shadow: "#512B55",
        accent: "#F5B58E",
    },
};

type KlyrOrbProps = {
    size?: number | string;
    animated?: boolean;
    mode?: KlyrOrbMode;
    palette?: KlyrOrbPaletteName | KlyrOrbPalette;
    audioLevel?: number;
    className?: string;
    label?: string;
    onActivate?: () => void;
    actionLabel?: string;
};

type OrbSettings = {
    mode: KlyrOrbMode;
    palette: KlyrOrbPalette;
    audioLevel: number;
};

function clamp(value: number, min: number, max: number) {
    return Math.min(max, Math.max(min, value));
}

function rgba(hex: string, alpha: number) {
    const value = hex.replace("#", "");
    const red = parseInt(value.slice(0, 2), 16);
    const green = parseInt(value.slice(2, 4), 16);
    const blue = parseInt(value.slice(4, 6), 16);
    return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
}

function createNoiseTexture() {
    const texture = document.createElement("canvas");
    const context = texture.getContext("2d");

    if (!context) return texture;

    texture.width = 192;
    texture.height = 192;

    const image = context.createImageData(texture.width, texture.height);

    for (let index = 0; index < image.data.length; index += 4) {
        const grain = Math.random() > 0.5 ? 255 : 0;
        image.data[index] = grain;
        image.data[index + 1] = grain;
        image.data[index + 2] = grain;
        image.data[index + 3] = 18 + Math.random() * 28;
    }

    context.putImageData(image, 0, 0);
    return texture;
}

/**
 * Reusable KLYR orb visual.
 *
 * Use the mode prop to switch between idle, listening, thinking and speaking.
 * Feed a normalized 0..1 audioLevel when connecting it to a real audio stream.
 * Pass onActivate to show the optional centered action button.
 */
export default function KlyrOrb({
    size = 240,
    animated = true,
    mode = "idle",
    palette = "ember",
    audioLevel = 0,
    className = "",
    label = "KLYR Labs animated orb",
    onActivate,
    actionLabel = "Play demonstration",
}: KlyrOrbProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const settingsRef = useRef<OrbSettings>({
        mode,
        palette: typeof palette === "string" ? PALETTES[palette] : palette,
        audioLevel: clamp(audioLevel, 0, 1),
    });

    settingsRef.current = {
        mode,
        palette: typeof palette === "string" ? PALETTES[palette] : palette,
        audioLevel: clamp(audioLevel, 0, 1),
    };

    useEffect(() => {
        const canvas = canvasRef.current;
        const context = canvas?.getContext("2d", { alpha: true });
        const wrapper = canvas?.parentElement;

        if (!canvas || !context || !wrapper) return;

        let width = 0;
        let height = 0;
        let time = 0;
        let frameId = 0;
        let isVisible = true;
        let isReducedMotion = !animated || window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        ).matches;

        const pointer = { x: 0, y: 0 };
        const noiseTexture = createNoiseTexture();

        const resize = () => {
            const bounds = wrapper.getBoundingClientRect();
            const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

            width = Math.max(1, bounds.width);
            height = Math.max(1, bounds.height);
            canvas.width = Math.round(width * pixelRatio);
            canvas.height = Math.round(height * pixelRatio);
            context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

            if (isReducedMotion) draw();
        };

        const draw = () => {
            const { mode: currentMode, palette: colors, audioLevel: level } =
                settingsRef.current;
            const energy = clamp(level, 0, 1);
            const shortestSide = Math.min(width, height);
            const centerX = width / 2;
            const centerY = height / 2;
            const radius = shortestSide * 0.405;
            const motion = isReducedMotion ? 0 : time;
            const pointerX = pointer.x * radius * 0.08;
            const pointerY = pointer.y * radius * 0.08;

            context.clearRect(0, 0, width, height);

            // A soft ambient glow keeps the orb lifted from the page.
            const glow = context.createRadialGradient(
                centerX,
                centerY,
                radius * 0.35,
                centerX,
                centerY,
                radius * 1.5,
            );
            glow.addColorStop(0, rgba(colors.accent, 0.2));
            glow.addColorStop(1, rgba(colors.accent, 0));
            context.fillStyle = glow;
            context.fillRect(0, 0, width, height);

            // Listening and speaking states emit gentle energy rings.
            if (currentMode === "listening" || currentMode === "speaking") {
                const pulse = currentMode === "speaking"
                    ? 0.06 + energy * 0.12
                    : 0.045 + Math.sin(motion * 1.7) * 0.025;

                for (let ring = 0; ring < 2; ring += 1) {
                    const ringRadius = radius * (1.12 + ring * 0.13 + pulse);
                    context.beginPath();
                    context.arc(centerX, centerY, ringRadius, 0, Math.PI * 2);
                    context.strokeStyle = rgba(
                        colors.accent,
                        (currentMode === "speaking" ? 0.16 + energy * 0.16 : 0.13) /
                            (ring + 1),
                    );
                    context.lineWidth = 1.2;
                    context.stroke();
                }
            }

            // Ground shadow.
            context.save();
            context.filter = `blur(${radius * 0.1}px)`;
            context.fillStyle = rgba(colors.shadow, 0.2);
            context.beginPath();
            context.ellipse(
                centerX,
                centerY + radius * 0.86,
                radius * 0.62,
                radius * 0.1,
                0,
                0,
                Math.PI * 2,
            );
            context.fill();
            context.restore();

            // Sphere body and organic colour fields.
            context.save();
            context.beginPath();
            context.arc(centerX, centerY, radius, 0, Math.PI * 2);
            context.clip();

            const body = context.createRadialGradient(
                centerX - radius * 0.28 + pointerX,
                centerY - radius * 0.34 + pointerY,
                radius * 0.035,
                centerX + radius * 0.06,
                centerY + radius * 0.08,
                radius * 1.12,
            );
            body.addColorStop(0, colors.highlight);
            body.addColorStop(0.27, colors.primary);
            body.addColorStop(0.66, colors.secondary);
            body.addColorStop(1, colors.shadow);
            context.fillStyle = body;
            context.fillRect(
                centerX - radius,
                centerY - radius,
                radius * 2,
                radius * 2,
            );

            const motionStrength = currentMode === "speaking"
                ? 1 + energy * 1.25
                : currentMode === "listening"
                    ? 1.12
                    : currentMode === "thinking"
                        ? 1.2
                        : 0.72;

            const blooms = [
                {
                    x: centerX + Math.sin(motion * 0.42) * radius * 0.34 + pointerX,
                    y: centerY + Math.cos(motion * 0.31) * radius * 0.28 + pointerY,
                    radius: radius * 0.72,
                    color: colors.highlight,
                    alpha: 0.66,
                    blend: "screen" as GlobalCompositeOperation,
                },
                {
                    x: centerX + Math.cos(motion * 0.29 + 2.1) * radius * 0.46,
                    y: centerY + Math.sin(motion * 0.37 + 1.4) * radius * 0.39,
                    radius: radius * 0.68,
                    color: colors.accent,
                    alpha: 0.52,
                    blend: "screen" as GlobalCompositeOperation,
                },
                {
                    x: centerX + Math.sin(motion * 0.24 + 3.2) * radius * 0.42,
                    y: centerY + Math.cos(motion * 0.27 + 2.4) * radius * 0.4,
                    radius: radius * 0.58,
                    color: colors.shadow,
                    alpha: 0.3,
                    blend: "multiply" as GlobalCompositeOperation,
                },
            ];

            blooms.forEach((bloom, index) => {
                const gradient = context.createRadialGradient(
                    bloom.x,
                    bloom.y,
                    0,
                    bloom.x,
                    bloom.y,
                    bloom.radius * motionStrength,
                );
                gradient.addColorStop(0, rgba(bloom.color, bloom.alpha));
                gradient.addColorStop(1, rgba(bloom.color, 0));
                context.globalCompositeOperation = bloom.blend;
                context.fillStyle = gradient;
                context.fillRect(
                    centerX - radius,
                    centerY - radius,
                    radius * 2,
                    radius * 2,
                );

                // A small glint drifts with the active audio states.
                if (index === 0 && currentMode === "speaking") {
                    context.globalAlpha = 0.16 + energy * 0.24;
                }
            });

            context.globalCompositeOperation = "soft-light";
            context.globalAlpha = 0.2;
            context.drawImage(
                noiseTexture,
                centerX - radius,
                centerY - radius,
                radius * 2,
                radius * 2,
            );

            // Soft edge shading adds depth without a hard outline.
            const edgeShade = context.createRadialGradient(
                centerX - radius * 0.2,
                centerY - radius * 0.24,
                radius * 0.28,
                centerX,
                centerY,
                radius * 1.04,
            );
            edgeShade.addColorStop(0, "rgba(255,255,255,0)");
            edgeShade.addColorStop(0.72, "rgba(31,20,38,0.03)");
            edgeShade.addColorStop(1, "rgba(20,12,28,0.28)");
            context.globalCompositeOperation = "multiply";
            context.globalAlpha = 1;
            context.fillStyle = edgeShade;
            context.fillRect(
                centerX - radius,
                centerY - radius,
                radius * 2,
                radius * 2,
            );

            // Broad glossy highlight.
            context.globalCompositeOperation = "screen";
            context.globalAlpha = 0.42;
            const highlight = context.createRadialGradient(
                centerX - radius * 0.3 + pointerX,
                centerY - radius * 0.38 + pointerY,
                radius * 0.02,
                centerX - radius * 0.2,
                centerY - radius * 0.2,
                radius * 0.82,
            );
            highlight.addColorStop(0, "rgba(255,255,255,0.55)");
            highlight.addColorStop(0.3, "rgba(255,255,255,0.1)");
            highlight.addColorStop(1, "rgba(255,255,255,0)");
            context.fillStyle = highlight;
            context.fillRect(
                centerX - radius,
                centerY - radius,
                radius * 2,
                radius * 2,
            );
            context.restore();

            // A fine rim keeps the silhouette crisp against pale backgrounds.
            context.beginPath();
            context.arc(centerX, centerY, radius, 0, Math.PI * 2);
            context.strokeStyle = "rgba(255,255,255,0.22)";
            context.lineWidth = 1;
            context.stroke();

            // Thinking state gets a restrained orbiting indicator.
            if (currentMode === "thinking") {
                for (let dot = 0; dot < 3; dot += 1) {
                    const angle = motion * 0.55 + (dot / 3) * Math.PI * 2;
                    const orbit = radius * 1.12;
                    context.beginPath();
                    context.arc(
                        centerX + Math.cos(angle) * orbit,
                        centerY + Math.sin(angle) * orbit,
                        2.5,
                        0,
                        Math.PI * 2,
                    );
                    context.fillStyle = rgba(colors.accent, 0.6);
                    context.fill();
                }
            }
        };

        const animate = () => {
            draw();
            const { mode: currentMode } = settingsRef.current;
            const speed = currentMode === "thinking" ? 1.15 : 0.72;
            time += 0.016 * speed;
            frameId = window.requestAnimationFrame(animate);
        };

        const startAnimation = () => {
            if (frameId || isReducedMotion || !isVisible || document.hidden) return;
            frameId = window.requestAnimationFrame(animate);
        };

        const stopAnimation = () => {
            if (frameId) window.cancelAnimationFrame(frameId);
            frameId = 0;
        };

        const handlePointerMove = (event: PointerEvent) => {
            if (event.pointerType === "touch") return;
            const bounds = wrapper.getBoundingClientRect();
            pointer.x = clamp((event.clientX - bounds.left) / bounds.width - 0.5, -0.5, 0.5);
            pointer.y = clamp((event.clientY - bounds.top) / bounds.height - 0.5, -0.5, 0.5);
            if (isReducedMotion) draw();
        };

        const handlePointerLeave = () => {
            pointer.x = 0;
            pointer.y = 0;
            if (isReducedMotion) draw();
        };

        const handleVisibilityChange = () => {
            if (document.hidden) {
                stopAnimation();
            } else {
                startAnimation();
            }
        };

        const motionPreference = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        );
        const handleMotionPreference = (event: MediaQueryListEvent) => {
            isReducedMotion = !animated || event.matches;
            if (isReducedMotion) {
                stopAnimation();
                draw();
            } else {
                startAnimation();
            }
        };

        const observer = new IntersectionObserver(([entry]) => {
            isVisible = entry.isIntersecting;
            if (isVisible) {
                if (isReducedMotion) draw();
                else startAnimation();
            } else {
                stopAnimation();
            }
        });

        const resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(wrapper);
        observer.observe(wrapper);
        wrapper.addEventListener("pointermove", handlePointerMove);
        wrapper.addEventListener("pointerleave", handlePointerLeave);
        document.addEventListener("visibilitychange", handleVisibilityChange);
        motionPreference.addEventListener("change", handleMotionPreference);

        resize();
        startAnimation();

        return () => {
            stopAnimation();
            resizeObserver.disconnect();
            observer.disconnect();
            wrapper.removeEventListener("pointermove", handlePointerMove);
            wrapper.removeEventListener("pointerleave", handlePointerLeave);
            document.removeEventListener("visibilitychange", handleVisibilityChange);
            motionPreference.removeEventListener("change", handleMotionPreference);
        };
    }, [animated]);

    const orbStyle = {
        width: typeof size === "number" ? `${size}px` : size,
        height: typeof size === "number" ? `${size}px` : size,
    };

    return (
        <div
            className={`klyr-orb relative isolate aspect-square shrink-0 overflow-visible ${className}`}
            style={orbStyle}
            role={onActivate ? undefined : "img"}
            aria-label={onActivate ? undefined : label}
        >
            <canvas
                ref={canvasRef}
                className="absolute inset-0 h-full w-full"
                aria-hidden="true"
            />

            {onActivate && (
                <button
                    type="button"
                    onClick={onActivate}
                    aria-label={actionLabel}
                    className="absolute left-1/2 top-1/2 inline-flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#111111] shadow-[0_5px_24px_rgba(0,0,0,0.16)] transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--brand)]"
                >
                    <Play size={26} fill="currentColor" strokeWidth={1.5} />
                </button>
            )}
        </div>
    );
}
