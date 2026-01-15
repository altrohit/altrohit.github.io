"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ExternalLink, Code2 } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ProjectCardProps {
    title: string;
    description: string;
    tags: string[];
    codeSnippet: string;
    demoOutput: string;
    caseStudy?: {
        problem: string;
        solution: string;
        impact: string;
    };
    className?: string;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
    title,
    description,
    tags,
    codeSnippet,
    demoOutput,
    caseStudy,
    className,
}) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className={cn("group py-8 border-b border-white/5 last:border-0", className)}>
            <div className="flex flex-col md:flex-row gap-8 md:items-start group-hover:bg-white/[0.01] transition-all -mx-4 px-4 rounded-2xl">
                <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-4 mb-4">
                        <h3 className="text-2xl font-bold tracking-tight text-starlight group-hover:text-terminal-green transition-colors">{title}</h3>
                        <div className="flex gap-2">
                            {tags.slice(0, 3).map((tag) => (
                                <span key={tag} className="text-[10px] font-mono text-muted-grey uppercase tracking-wider px-2 py-0.5 rounded bg-panel-grey border border-white/5">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>

                    <p className="text-lg text-muted-grey leading-relaxed max-w-2xl font-light mb-6">
                        {description}
                    </p>

                    <div className="flex items-center gap-6">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="flex items-center gap-2 text-xs font-mono font-bold text-terminal-green hover:text-starlight transition-colors"
                        >
                            <ChevronDown className={cn("h-4 w-4 transition-transform", isOpen && "rotate-180")} />
                            {isOpen ? "Hide Signal Analysis" : "View Signal Analysis"}
                        </button>
                    </div>
                </div>

                <div className="hidden md:block w-48 pt-2">
                    <div className="text-[10px] text-muted-grey uppercase tracking-[0.2em] font-bold mb-2">Key Result</div>
                    <p className="text-sm font-mono text-terminal-green italic">
                        {caseStudy?.impact.split(".")[0]}.
                    </p>
                </div>
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                    >
                        <div className="pt-8 grid grid-cols-1 md:grid-cols-2 gap-12 text-sm leading-relaxed">
                            <div className="space-y-6">
                                <div>
                                    <h4 className="text-[10px] uppercase tracking-widest text-muted-grey font-bold mb-3">Context & Problem</h4>
                                    <p className="text-muted-grey font-light">{caseStudy?.problem}</p>
                                </div>
                                <div>
                                    <h4 className="text-[10px] uppercase tracking-widest text-muted-grey font-bold mb-3">The Solution</h4>
                                    <p className="text-muted-grey font-light">{caseStudy?.solution}</p>
                                </div>
                            </div>
                            <div className="bg-panel-grey/50 rounded-2xl p-6 border border-white/5 font-mono">
                                <h4 className="text-[10px] uppercase tracking-widest text-muted-grey font-bold mb-4">Technical Preview</h4>
                                <div className="text-starlight/80 text-xs space-y-2">
                                    <div className="text-muted-grey opacity-50">&gt; cat config.yaml</div>
                                    <pre className="text-terminal-green overflow-x-auto whitespace-pre-wrap">
                                        {codeSnippet}
                                    </pre>
                                    <div className="pt-4 text-muted-grey opacity-50">&gt; run tests</div>
                                    <pre className="text-electric-teal whitespace-pre-wrap">
                                        {demoOutput}
                                    </pre>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default ProjectCard;
