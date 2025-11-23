"use client";
import { motion } from "framer-motion";

export const MultiAgentVisual = () => {
    return (
        <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-panel-grey border border-white/10 relative overflow-hidden flex items-center justify-center">
            {/* Background Grid/Pulse */}
            <div className="absolute inset-0 bg-electric-teal/5" />

            {/* Central Node (The Task/Environment) */}
            <motion.div
                className="w-10 h-10 bg-electric-teal/20 rounded-full flex items-center justify-center z-10 border border-electric-teal/50 backdrop-blur-sm"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
            >
                <div className="w-3 h-3 bg-electric-teal rounded-full shadow-[0_0_10px_rgba(45,212,191,0.8)]" />
            </motion.div>

            {/* Orbiting Agents */}
            {[0, 1, 2].map((i) => (
                <motion.div
                    key={i}
                    className="absolute w-full h-full flex items-center justify-center pointer-events-none"
                    initial={{ rotate: i * 120 }}
                    animate={{ rotate: 360 + i * 120 }}
                    transition={{ duration: 10 + i * 2, repeat: Infinity, ease: "linear" }}
                >
                    <motion.div
                        className="w-3 h-3 bg-terminal-green rounded-full absolute shadow-[0_0_8px_rgba(74,222,128,0.6)] border border-void-slate"
                        style={{ transform: `translateY(-${32 + i * 6}px)` }}
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}
                    />
                </motion.div>
            ))}
        </div>
    );
};
