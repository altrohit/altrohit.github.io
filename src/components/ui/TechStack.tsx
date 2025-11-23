"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const categories = [
    {
        name: "AI/ML Research",
        items: ["PyTorch", "TensorFlow", "Transformers", "LLMs", "LangChain", "RAG", "CrewAI", "RL"],
        color: "text-electric-teal"
    },
    {
        name: "Specialized Areas",
        items: ["Differential Privacy", "Privacy-Preserving Tech", "Custom NER"],
        color: "text-terminal-green"
    },
    {
        name: "Development",
        items: ["Python", "C/C++", "AWS", "Docker", "Git", "Bash", "Streamlit"],
        color: "text-blue-400"
    }
];

export const TechStack = () => {
    const [step, setStep] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setStep((prev) => (prev < categories.length * 2 + 1 ? prev + 1 : prev));
        }, 800);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-void-slate border border-white/10 p-2 font-mono text-xs relative overflow-hidden flex-col">
            {/* Terminal Window Controls */}
            <div className="flex gap-2 mb-2 opacity-50">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
            </div>

            {/* Terminal Content */}
            <div className="flex flex-col gap-1 z-10 h-full">
                <div className="text-muted-grey">
                    rohit@dev:~$ <span className="text-starlight">./list-skills.sh --all</span>
                </div>

                {categories.map((cat, i) => (
                    <div key={cat.name} className="flex flex-col gap-0.5">
                        {step > i * 2 && (
                            <motion.div
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="flex items-center gap-2"
                            >
                                <span className="text-electric-teal">➜</span>
                                <span className="text-starlight font-bold">{cat.name}</span>
                            </motion.div>
                        )}

                        {step > i * 2 + 1 && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="pl-5 flex flex-wrap gap-1.5"
                            >
                                {cat.items.map((item) => (
                                    <span key={item} className={`${cat.color} opacity-90`}>
                                        {item}
                                    </span>
                                ))}
                                {/* Inline Cursor for the last item */}
                                {i === categories.length - 1 && step > categories.length * 2 && (
                                    <motion.span
                                        animate={{ opacity: [0, 1, 0] }}
                                        transition={{ duration: 0.8, repeat: Infinity }}
                                        className="inline-block w-2 h-4 bg-terminal-green ml-1 align-middle"
                                    />
                                )}
                            </motion.div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};
