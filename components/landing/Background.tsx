"use client";

import { motion } from "framer-motion";

const nodes = [
    { x: "18%", y: "30%", size: 14 },
    { x: "36%", y: "18%", size: 10 },
    { x: "56%", y: "42%", size: 18 },
    { x: "72%", y: "22%", size: 12 },
    { x: "82%", y: "58%", size: 16 },
    { x: "42%", y: "72%", size: 14 },
];

export default function Background() {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="hero-gradient" />

            {nodes.map((node, index) => (
                <motion.div
                    key={index}
                    animate={{
                        y: [0, -12, 0],
                        opacity: [0.3, 1, 0.3],
                    }}
                    transition={{
                        duration: 5 + index,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="absolute rounded-full bg-violet-400"
                    style={{
                        left: node.x,
                        top: node.y,
                        width: node.size,
                        height: node.size,
                        boxShadow: "0 0 35px rgba(139,92,246,.75)",
                    }}
                />
            ))}
        </div>
    );
}
