"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Sparkles } from "lucide-react";

export default function ChatWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<{ role: "user" | "ai"; text: string }[]>([
        { role: "ai", text: "Hello! I'm Rohit's AI assistant. Ask me about his research in Multi-Agent Systems or his work on PII detection." },
    ]);
    const [inputValue, setInputValue] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    const handleSend = async () => {
        if (!inputValue.trim()) return;

        const userMessage = inputValue;
        setInputValue("");
        setMessages((prev) => [...prev, { role: "user", text: userMessage }]);
        setIsTyping(true);

        // Simulate AI processing and streaming
        setTimeout(() => {
            const response = generateResponse(userMessage);
            streamResponse(response);
        }, 1000);
    };

    const streamResponse = (fullText: string) => {
        let currentText = "";
        let i = 0;

        // Add empty AI message first
        setMessages((prev) => [...prev, { role: "ai", text: "" }]);

        const interval = setInterval(() => {
            if (i < fullText.length) {
                currentText += fullText.charAt(i);
                setMessages((prev) => {
                    const newMessages = [...prev];
                    newMessages[newMessages.length - 1].text = currentText;
                    return newMessages;
                });
                i++;
            } else {
                clearInterval(interval);
                setIsTyping(false);
            }
        }, 30);
    };

    const generateResponse = (query: string): string => {
        const lowerQuery = query.toLowerCase();
        if (lowerQuery.includes("video") || lowerQuery.includes("streaming")) {
            return "Rohit optimized video streaming efficiency by implementing a Reinforcement Learning agent that adapts bitrate in real-time. This resulted in a 40% reduction in buffering events.";
        }
        if (lowerQuery.includes("pii") || lowerQuery.includes("ner") || lowerQuery.includes("privacy")) {
            return "His PII Detection System achieves 95% precision using a custom Transformer-based model. It can identify names, locations, and emails in unstructured text with high accuracy.";
        }
        if (lowerQuery.includes("agent") || lowerQuery.includes("crewai")) {
            return "Rohit is currently building multi-agent systems using CrewAI. He's exploring how autonomous agents can collaborate to solve complex research tasks.";
        }
        return "That's an interesting question! While I focus on Rohit's technical work, I can tell you he is passionate about building AI systems that solve real-world problems. Try asking about his PII project or video streaming research.";
    };

    return (
        <>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.9 }}
                        className="fixed bottom-24 right-6 w-80 md:w-96 h-[32rem] bg-panel-grey/90 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden"
                    >
                        {/* Header */}
                        <div className="p-4 border-b border-white/10 flex justify-between items-center bg-void-slate/50">
                            <div className="flex items-center gap-2">
                                <Sparkles className="w-4 h-4 text-electric-teal" />
                                <span className="font-bold text-starlight text-sm">Rohit's AI Assistant</span>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="text-muted-grey hover:text-starlight transition-colors"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>

                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4">
                            {messages.map((msg, idx) => (
                                <div
                                    key={idx}
                                    className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                                >
                                    <div
                                        className={`max-w-[80%] p-3 rounded-xl text-sm ${msg.role === "user"
                                                ? "bg-electric-teal text-void-slate font-medium"
                                                : "bg-void-slate border border-white/5 text-muted-grey"
                                            }`}
                                    >
                                        {msg.text}
                                        {msg.role === "ai" && idx === messages.length - 1 && isTyping && (
                                            <span className="inline-block w-1.5 h-3 ml-1 bg-electric-teal animate-pulse" />
                                        )}
                                    </div>
                                </div>
                            ))}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input */}
                        <div className="p-4 border-t border-white/10 bg-void-slate/50">
                            <div className="relative">
                                <input
                                    type="text"
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                    onKeyDown={(e) => e.key === "Enter" && handleSend()}
                                    placeholder="Ask about my research..."
                                    className="w-full bg-panel-grey border border-white/10 rounded-lg pl-4 pr-10 py-2 text-sm text-starlight focus:outline-none focus:border-electric-teal transition-colors placeholder:text-muted-grey/50"
                                />
                                <button
                                    onClick={handleSend}
                                    disabled={!inputValue.trim() || isTyping}
                                    className="absolute right-2 top-1/2 -translate-y-1/2 text-electric-teal disabled:opacity-50 hover:text-terminal-green transition-colors"
                                >
                                    <Send className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-6 right-6 w-14 h-14 bg-electric-teal rounded-full flex items-center justify-center shadow-lg shadow-electric-teal/20 z-50 text-void-slate hover:bg-terminal-green transition-colors"
            >
                {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
            </motion.button>
        </>
    );
}
