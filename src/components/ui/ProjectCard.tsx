"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal } from "lucide-react";

interface ProjectCardProps {
    title: string;
    description: string;
    tags: string[];
    codeSnippet: string;
    demoOutput: string;
}

export default function ProjectCard({
    title,
    description,
    tags,
    codeSnippet,
    demoOutput,
}: ProjectCardProps) {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div
            className="relative group rounded-xl bg-panel-grey border border-white/10 overflow-hidden hover:shadow-2xl transition-all duration-300 h-[24rem]"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Default State: Project Info */}
            <div className="absolute inset-0 p-6 flex flex-col justify-between z-10">
                <div>
                    <div className="flex items-center gap-2 mb-4">
                        <Terminal className="text-electric-teal h-5 w-5" />
                        <h3 className="text-xl font-bold text-starlight">{title}</h3>
                    </div>
                    <p className="text-slate-300 mb-4 text-sm leading-relaxed">{description}</p>
                    <div className="flex flex-wrap gap-2">
                        {tags.map((tag) => (
                            <span
                                key={tag}
                                className="px-2 py-1 rounded-md bg-void-slate text-sm font-mono text-electric-teal border border-electric-teal/20"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>

                <div className="text-sm text-muted-grey font-mono group-hover:text-electric-teal transition-colors">
                    &gt; Hover to execute_
                </div>
            </div>

            {/* Hover State: Terminal Animation */}
            <AnimatePresence>
                {isHovered && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        className="absolute inset-0 bg-void-slate p-6 font-mono text-xs md:text-sm z-20 overflow-hidden"
                    >
                        <div className="flex items-center gap-2 mb-4 border-b border-white/10 pb-2">
                            <div className="w-3 h-3 rounded-full bg-red-500" />
                            <div className="w-3 h-3 rounded-full bg-yellow-500" />
                            <div className="w-3 h-3 rounded-full bg-green-500" />
                            <span className="ml-2 text-muted-grey">bash</span>
                        </div>
                        <div className="space-y-2">
                            <div className="text-starlight">
                                <span className="text-electric-teal">➜</span> ~ {codeSnippet}
                            </div>
                            <TypewriterEffect text={demoOutput} />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

const TypewriterEffect = ({ text }: { text: string }) => {
    const [displayedText, setDisplayedText] = useState("");

    useEffect(() => {
        let i = 0;
        const timer = setInterval(() => {
            if (i < text.length) {
                setDisplayedText((prev) => prev + text.charAt(i));
                i++;
            } else {
                clearInterval(timer);
            }
        }, 30);

        return () => clearInterval(timer);
    }, [text]);

    return (
        <div className="text-terminal-green whitespace-pre-wrap">
            {displayedText}
            <span className="animate-pulse">_</span>
        </div>
    );
};
