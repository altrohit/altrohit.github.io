"use client";

import {
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  FileText,
  ShieldCheck,
  Zap,
  BookOpen,
  Scale,
} from "lucide-react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import ProjectCard from "@/components/ui/ProjectCard";
import ChatWidget from "@/components/ChatWidget";

export default function Home() {
  return (
    <main className="min-h-screen bg-void-slate font-sans text-starlight antialiased selection:bg-terminal-green selection:text-void-slate">
      <Navbar />
      <ChatWidget />

      <div className="max-w-4xl mx-auto px-6 pt-32 md:pt-48 pb-32">
        {/* --- SECTION 1: IDENTITY & VALUE --- */}
        <section className="mb-40">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-panel-grey border border-white/5 text-[10px] font-mono text-terminal-green mb-8 uppercase tracking-widest">
              Senior Researcher @ TCS Research
            </div>

            <h1 className="text-5xl md:text-8xl font-bold tracking-tight mb-8 leading-[1.05]">
              Securing the <span className="text-electric-teal">Future of AI</span> through <span className="text-terminal-green">Privacy</span>.
            </h1>

            <p className="text-xl md:text-2xl text-muted-grey max-w-2xl leading-relaxed font-light mb-12">
              I specialize in <span className="text-starlight font-normal underline decoration-terminal-green/30 decoration-2 underline-offset-4">Privacy-Preserving GenAI</span>. I bridge the gap between theoretical research and production-ready, secure autonomous agents.
            </p>

            <div className="flex flex-wrap gap-8 items-center">
              <a
                href="#work"
                className="group flex items-center gap-2 text-lg font-bold text-starlight hover:text-terminal-green transition-colors"
              >
                View Selected Research <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="/CV/Resume_Rohit_Gupta.pdf"
                target="_blank"
                className="flex items-center gap-2 text-sm font-mono text-muted-grey hover:text-starlight transition-colors"
              >
                <FileText className="h-4 w-4" /> Curriculum Vitae (PDF)
              </a>
            </div>
          </motion.div>
        </section>

        {/* --- SECTION 2: PROOF & SIGNAL --- */}
        <section className="mb-40 grid grid-cols-1 md:grid-cols-3 gap-12 border-y border-white/5 py-16">
          <div className="flex flex-col gap-2">
            <div className="text-4xl font-mono font-bold text-terminal-green">1 Patent</div>
            <div className="text-[11px] text-muted-grey uppercase tracking-[0.2em] font-bold">Privacy Infrastructure</div>
            <p className="text-xs text-muted-grey/60 mt-2 italic">Method for providing data privacy in IT operations...</p>
          </div>
          <div className="flex flex-col gap-2">
            <div className="text-4xl font-mono font-bold text-electric-teal">4+ Years</div>
            <div className="text-[11px] text-muted-grey uppercase tracking-[0.2em] font-bold">Industry Research</div>
            <p className="text-xs text-muted-grey/60 mt-2">Focused on PII Masking & RL Bitrate Discovery</p>
          </div>
          <div className="flex flex-col gap-2">
            <div className="text-4xl font-mono font-bold text-starlight">4 Pubs</div>
            <div className="text-[11px] text-muted-grey uppercase tracking-[0.2em] font-bold">Peer-Reviewed</div>
            <p className="text-xs text-muted-grey/60 mt-2 italic">IoT, Edge Computing, & ML Performance</p>
          </div>
        </section>

        {/* --- SECTION 3: DEEP DIVE (THINKING STYLE) --- */}
        <section className="mb-40">
          <h2 className="text-[11px] uppercase tracking-[0.4em] text-muted-grey mb-12 flex items-center gap-4 font-bold">
            Focus Areas
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div className="group">
              <div className="w-10 h-10 rounded-xl bg-terminal-green/10 flex items-center justify-center text-terminal-green mb-6 border border-terminal-green/20">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="text-2xl font-bold mb-4 tracking-tight group-hover:text-terminal-green transition-colors">Privacy-Preserving Agents</h3>
              <p className="text-muted-grey leading-relaxed">
                LLMs are powerful but leaks PII easily. My research develops optimization-based masking layers that strip sensitive data from prompts without losing the task's semantic intent.
              </p>
            </div>
            <div className="group">
              <div className="w-10 h-10 rounded-xl bg-electric-teal/10 flex items-center justify-center text-electric-teal mb-6 border border-electric-teal/20">
                <Zap className="h-5 w-5" />
              </div>
              <h3 className="text-2xl font-bold mb-4 tracking-tight group-hover:text-electric-teal transition-colors">Post-Quantum AI Security</h3>
              <p className="text-muted-grey leading-relaxed">
                Building ML regression engines to predict performance overhead of Kyber/Dilithium algorithms on constrained edge hardware—securing today's IoT for tomorrow's threats.
              </p>
            </div>
            <div className="group">
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-starlight mb-6 border border-white/10">
                <BookOpen className="h-5 w-5" />
              </div>
              <h3 className="text-2xl font-bold mb-4 tracking-tight group-hover:text-terminal-green transition-colors">Semantic Discovery</h3>
              <p className="text-muted-grey leading-relaxed">
                Using Multi-Armed Bandit policies to optimize bitrate and content discovery across distributed edge clusters, reducing search latency by up to 40%.
              </p>
            </div>
            <div className="group">
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-starlight mb-6 border border-white/10">
                <Scale className="h-5 w-5" />
              </div>
              <h3 className="text-2xl font-bold mb-4 tracking-tight group-hover:text-terminal-green transition-colors">Multi-Agent Orchestration</h3>
              <p className="text-muted-grey leading-relaxed">
                Leveraging CrewAI for automated security reasoning, allowing autonomous agents to research, debate, and neutralize zero-day threats in milliseconds.
              </p>
            </div>
          </div>
        </section>

        {/* --- SECTION 4: RESEARCH OUTPUT (PROJECTS) --- */}
        <section id="work" className="mb-40 pt-16 border-t border-white/5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <h2 className="text-[11px] uppercase tracking-[0.4em] text-muted-grey mb-4 font-bold">
                Selected Work
              </h2>
              <h3 className="text-3xl font-bold tracking-tight">The intersection of <br />code and research.</h3>
            </div>
            <div className="text-sm text-muted-grey max-w-xs font-light">
              Each project represents a specific research breakthrough or patented implementation.
            </div>
          </div>

          <div className="grid grid-cols-1 gap-12">
            {projects.map((project, i) => (
              <ProjectCard
                key={i}
                {...project}
                className="bg-transparent border-none p-0"
              />
            ))}
          </div>

          <div className="mt-24 p-12 rounded-3xl bg-panel-grey border border-white/5 text-center relative overflow-hidden">
            <div className="relative z-10">
              <h4 className="text-xl font-bold mb-4">Interested in the technical weeds?</h4>
              <p className="text-muted-grey mb-8 max-w-sm mx-auto font-light">
                All my open-source experiments, benchmarks, and scripts are available on GitHub.
              </p>
              <a
                href="https://github.com/altrohit"
                target="_blank"
                className="inline-flex items-center gap-2 px-6 py-3 bg-starlight text-void-slate font-bold rounded-xl hover:bg-terminal-green transition-colors"
              >
                <Github className="h-5 w-5" /> View Open Research
              </a>
            </div>
          </div>
        </section>

        {/* --- SECTION 5: NEXT ACTION --- */}
        <section id="contact" className="py-20 border-t border-white/5">
          <div className="flex flex-col md:flex-row gap-20">
            <div className="flex-1">
              <h2 className="text-4xl font-bold mb-8">Let&apos;s build the <br /><span className="text-terminal-green">next generation</span> of secure AI.</h2>
              <div className="flex flex-col gap-6">
                <a
                  href="mailto:contact@rohit.dev"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 rounded-full bg-terminal-green/10 flex items-center justify-center text-terminal-green border border-terminal-green/20 group-hover:bg-terminal-green group-hover:text-void-slate transition-all">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-grey uppercase tracking-widest font-bold">Email</div>
                    <div className="text-lg font-mono">contact@rohit.dev</div>
                  </div>
                </a>
                <a
                  href="https://linkedin.com/in/orhitg"
                  target="_blank"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 rounded-full bg-electric-teal/10 flex items-center justify-center text-electric-teal border border-electric-teal/20 group-hover:bg-electric-teal group-hover:text-void-slate transition-all">
                    <Linkedin className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-grey uppercase tracking-widest font-bold">LinkedIn</div>
                    <div className="text-lg font-mono">linkedin.com/in/orhitg</div>
                  </div>
                </a>
              </div>
            </div>
            <div className="flex-1 text-muted-grey leading-relaxed font-light text-lg">
              <p className="mb-8">
                I am usually in the lab or deep in a research paper, but I always make time for high-signal conversations.
              </p>
              <p>
                Reach out if you are working on <span className="text-starlight font-bold italic">Privacy-Preserving Agents</span>, <span className="text-starlight font-bold italic">RAG Optimization</span>, or if you want to collaborate on a new research paper.
              </p>
            </div>
          </div>

          <div className="mt-40 text-center text-xs text-muted-grey/40 uppercase tracking-[0.5em] font-bold">
            © {new Date().getFullYear()} Rohit Gupta · Non-custodial Website
          </div>
        </section>
      </div>
    </main>
  );
}

const projects = [
  {
    title: "Privacy-Preserving IT Ops",
    description:
      "Patented framework for minimizing sensitive data exposure in IT operations using optimization algorithms.",
    tags: ["Optimization", "Privacy", "Patent"],
    codeSnippet: "python optimize_privacy.py --constraints 'gdpr'",
    demoOutput:
      "[INFO] Loading constraints...\n[OPTIMIZING] Minimizing data exposure...\n[SUCCESS] Exposure reduced by 52%.\n[PATENT] Granted: 'Method for providing data privacy...'",
    caseStudy: {
      problem: "Sensitive logs in IT operations often leak PII, creating GDPR risks during debugging.",
      solution: "Developed an optimization algorithm that identifies minimal necessary data fields for troubleshooting while masking others.",
      impact: "Patented solution achieved 52%+ reduction in data exposure with zero impact on operational efficiency."
    }
  },
  {
    title: "RL Video Streaming",
    description:
      "Reinforcement Learning model for adaptive bitrate optimization in IoT delivering premium quality at scale.",
    tags: ["PyTorch", "RL", "Edge Computing"],
    codeSnippet: "python train_rl_agent.py --env 'IoT-Stream'",
    demoOutput:
      "[EPOCH 500] Reward: 92.4\n[TEST] Buffer Ratio: 0.5% (6x improvement)\n[INFO] Q-Learning converged.\n[DEPLOY] Model ready for Edge Node.",
    caseStudy: {
      problem: "Traditional bitrate algorithms struggle with the volatile bandwidth of IoT edge networks.",
      solution: "Trained a DRL agent to predict network conditions and proactively adjust quality to prevent buffering.",
      impact: "Achieved 40% improvement in perceived video quality and a 6x reduction in buffer events."
    }
  },
  {
    title: "Multi-Armed Bandit Search",
    description:
      "Novel MAB approach for efficient video segment discovery across distributed edge nodes.",
    tags: ["Algorithms", "IoT", "Research"],
    codeSnippet: "python mab_search.py --nodes 50",
    demoOutput:
      "[INIT] 50 Edge Nodes detected.\n[SEARCHING] Running MAB policy...\n[FOUND] Segment 'vid_04' on Node 12.\n[STATS] Discovery Rate: 90% (Optimal).",
    caseStudy: {
      problem: "Finding specific video segments in a massive mesh of edge nodes is computationally expensive.",
      solution: "Implemented an Upper Confidence Bound (UCB) MAB policy to balance exploration and exploitation of node content.",
      impact: "Reached 90% content discovery rate in 40% less time compared to standard indexing."
    }
  },
  {
    title: "Custom NER for PII",
    description:
      "Developed a custom spaCy-based NER model for automated PII detection in enterprise logs.",
    tags: ["spaCy", "NLP", "PII Detection"],
    codeSnippet: "python detect_pii.py --model 'custom_ner_v1'",
    demoOutput:
      "[LOADING] Custom NER Model...\n[SCANNING] 'enterprise_logs.txt'\n[DETECTED] 3 Entities: NAME, EMAIL, IP\n[PRECISION] 95% on validation set.",
    caseStudy: {
      problem: "Generic NER models fail on specialized enterprise logs containing domain-specific PII formats.",
      solution: "Fine-tuned spaCy transformers on a curated dataset of synthetic enterprise logs with customized entity heads.",
      impact: "Achieved 95% precision, enabling automated redaction workflows for 10k+ daily log files."
    }
  },
  {
    title: "PQC Performance Engine",
    description:
      "ML prediction engine for Post-Quantum Cryptographic performance estimation across hardware.",
    tags: ["ML", "Cryptography", "Research"],
    codeSnippet: "python predict_pqc.py --algo 'Kyber512'",
    demoOutput:
      "[INPUT] Algorithm: Kyber512, CPU: ARMv8\n[PREDICTING] Cycles: 45000\n[ACCURACY] Model confidence: 94%\n[RESULT] Optimal for edge deployment.",
    caseStudy: {
      problem: "Transitioning to PQC requires knowing hardware performance before deployment, which is hard to measure manually.",
      solution: "Built a regression-based ML engine that predicts cycle counts for PQC algorithms based on hardware specs.",
      impact: "Predicted performance with 94% accuracy, significantly speeding up crypto-agility migrations."
    }
  },
];
