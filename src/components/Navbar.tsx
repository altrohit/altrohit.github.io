"use client";

import { useState, useEffect } from "react";
import { FileText, Sun, Moon } from "lucide-react";

export default function Navbar() {
    const [theme, setTheme] = useState<"dark" | "light">("dark");
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const savedTheme = localStorage.getItem("theme") as "dark" | "light" || "dark";
        setTheme(savedTheme);
        document.documentElement.classList.toggle("light", savedTheme === "light");

        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const toggleTheme = () => {
        const newTheme = theme === "dark" ? "light" : "dark";
        setTheme(newTheme);
        localStorage.setItem("theme", newTheme);
        document.documentElement.classList.toggle("light", newTheme === "light");
    };

    return (
        <nav className={`fixed top-8 left-0 right-0 z-50 flex justify-center px-6 pointer-events-none transition-all duration-500 ${isScrolled ? "opacity-30 hover:opacity-100" : "opacity-100"}`}>
            <div className="max-w-4xl w-full flex items-center justify-between pointer-events-auto">
                <a href="/" className="text-starlight font-bold tracking-tighter text-xl flex items-center gap-2 hover:opacity-80 transition-opacity">
                    <div className="w-2 h-2 rounded-full bg-terminal-green animate-pulse" />
                    Rohit Gupta
                </a>

                <div className="flex items-center gap-6 md:gap-8">
                    <div className="hidden md:flex gap-8 text-[11px] font-mono text-muted-grey uppercase tracking-widest">
                        {["Work", "Blog", "Contact"].map((item) => (
                            <a
                                key={item}
                                href={item === "Blog" ? "/blog" : `#${item.toLowerCase()}`}
                                className="hover:text-terminal-green transition-colors"
                            >
                                {item}
                            </a>
                        ))}
                    </div>

                    <div className="flex items-center gap-3">
                        <button
                            onClick={toggleTheme}
                            className="p-2 rounded-full bg-panel-grey border border-white/5 text-muted-grey hover:text-terminal-green transition-all"
                            aria-label="Toggle Theme"
                        >
                            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                        </button>

                        <a
                            href="/CV/Resume_Rohit_Gupta.pdf"
                            target="_blank"
                            className="flex items-center gap-2 px-4 py-2 bg-panel-grey border border-white/5 text-[10px] font-mono font-bold text-starlight rounded-full hover:bg-white/5 transition-all uppercase tracking-widest"
                        >
                            <FileText className="h-3 w-3 text-terminal-green" /> Resume
                        </a>
                    </div>
                </div>
            </div>
        </nav>
    );
}
