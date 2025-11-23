import Navbar from "@/components/Navbar";
import ParticleBackground from "@/components/ui/ParticleBackground";
import { BentoGrid, BentoGridItem } from "@/components/ui/BentoGrid";
import {
  Brain,
  Github,
  Linkedin,
  MapPin,
  Terminal,
  Award,
  Activity,
  Cpu,
  GraduationCap,
} from "lucide-react";

import ProjectCard from "@/components/ui/ProjectCard";
import ChatWidget from "@/components/ChatWidget";

import { MultiAgentVisual } from "@/components/ui/MultiAgentVisual";
import { TechStack } from "@/components/ui/TechStack";

export default function Home() {
  return (
    <main className="min-h-screen relative overflow-hidden font-sans selection:bg-electric-teal selection:text-void-slate">
      <ParticleBackground />
      <div className="relative z-10">
        <Navbar />
        <ChatWidget />

        <div id="about" className="pt-32 pb-20 px-6">
          <BentoGrid className="max-w-4xl mx-auto md:auto-rows-[18rem]">
            {items.map((item, i) => (
              <BentoGridItem
                key={i}
                title={item.title}
                description={item.description}
                header={item.header}
                icon={item.icon}
                className={item.className}
              />
            ))}
          </BentoGrid>

          <section id="projects" className="max-w-4xl mx-auto mt-32">
            <h2 className="text-3xl font-bold text-starlight mb-8 flex items-center gap-2">
              <span className="text-electric-teal">~/</span> Selected Projects
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project, i) => (
                <ProjectCard
                  key={i}
                  title={project.title}
                  description={project.description}
                  tags={project.tags}
                  codeSnippet={project.codeSnippet}
                  demoOutput={project.demoOutput}
                />
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

const items = [
  {
    title: "Rohit Gupta",
    description: (
      <span className="text-base text-slate-300">
        AI/ML Researcher & GenAI Engineer.
        <br />
        Specializing in Privacy-Preserving AI, RL, and Agentic Systems.
      </span>
    ),
    header: (
      <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-panel-grey to-void-slate border border-white/10 p-6 flex-col justify-end">
        <h1 className="text-4xl md:text-6xl font-bold text-starlight mb-4">
          Researching <span className="text-electric-teal">Privacy</span> & <span className="text-terminal-green">GenAI</span>.
        </h1>
      </div>
    ),
    icon: <Terminal className="h-4 w-4 text-neutral-500" />,
    className: "md:col-span-2 md:row-span-2",
  },
  {
    title: "Current Focus",
    description: "Transitioning to Generative AI & Multi-Agent Systems.",
    header: <MultiAgentVisual />,
    icon: <Cpu className="h-4 w-4 text-neutral-500" />,
    className: "md:col-span-1",
  },
  {
    title: "Key Metrics",
    description: "1 Patent Granted | 4 Publications",
    header: (
      <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-panel-grey border border-white/10 flex-col items-center justify-center">
        <div className="text-3xl font-mono font-bold text-electric-teal">
          4+
        </div>
        <div className="text-xs text-muted-grey uppercase tracking-wider mt-1">
          Years Research Exp
        </div>
      </div>
    ),
    icon: <Award className="h-4 w-4 text-neutral-500" />,
    className: "md:col-span-1",
  },
  {
    title: "Education",
    description: "Masters and Bachelors in CSE from India's top colleges.",
    header: (
      <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-panel-grey border border-white/10 p-4 flex flex-col justify-center gap-4">
        <div className="flex flex-col">
          <span className="text-electric-teal font-bold text-base">MS by Research (CSE)</span>
          <span className="text-starlight text-sm">IIT Tirupati | 2018 - 2021</span>
          <span className="text-slate-400 text-xs">CGPA: 8.19</span>
        </div>
        <div className="w-full h-[1px] bg-white/10" />
        <div className="flex flex-col">
          <span className="text-electric-teal font-bold text-base">BTech in CSE</span>
          <span className="text-starlight text-sm">Hansraj College, DU | 2013 - 2017</span>
        </div>
      </div>
    ),
    icon: <GraduationCap className="h-4 w-4 text-neutral-500" />,
    className: "md:col-span-2",
  },
  {
    title: "Connect",
    description: (
      <div className="flex gap-4 mt-2 z-20 relative">
        <a
          href="https://github.com/altrohit"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-electric-teal transition-colors"
        >
          <Github className="h-5 w-5" />
        </a>
        <a
          href="https://linkedin.com/in/orhitg"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-electric-teal transition-colors"
        >
          <Linkedin className="h-5 w-5" />
        </a>
      </div>
    ),
    header: (
      <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-panel-grey border border-white/10 items-center justify-center">
        <div className="flex items-center gap-2 text-muted-grey">
          <MapPin className="h-5 w-5 text-electric-teal" />
          <span>Pune, India</span>
        </div>
      </div>
    ),
    icon: <MapPin className="h-4 w-4 text-neutral-500" />,
    className: "md:col-span-1",
  },
  {
    title: "Tech Stack",
    description: "Core frameworks and tools for building scalable, privacy-preserving AI systems.",
    header: <TechStack />,
    icon: <Brain className="h-4 w-4 text-neutral-500" />,
    className: "md:col-span-3",
  },
];

const projects = [
  {
    title: "Privacy-Preserving IT Ops",
    description:
      "Patented framework for minimizing sensitive data exposure in IT operations using optimization algorithms. Achieved 50%+ reduction in exposure.",
    tags: ["Optimization", "Privacy", "Patent"],
    codeSnippet: "python optimize_privacy.py --constraints 'gdpr'",
    demoOutput:
      "[INFO] Loading constraints...\n[OPTIMIZING] Minimizing data exposure...\n[SUCCESS] Exposure reduced by 52%.\n[PATENT] Granted: 'Method for providing data privacy...'",
  },
  {
    title: "RL Video Streaming",
    description:
      "Reinforcement Learning model for adaptive bitrate optimization in IoT. Achieved 40% quality improvement and 6x buffer reduction.",
    tags: ["PyTorch", "RL", "Edge Computing"],
    codeSnippet: "python train_rl_agent.py --env 'IoT-Stream'",
    demoOutput:
      "[EPOCH 500] Reward: 92.4\n[TEST] Buffer Ratio: 0.5% (6x improvement)\n[INFO] Q-Learning converged.\n[DEPLOY] Model ready for Edge Node.",
  },
  {
    title: "Multi-Armed Bandit Video Search",
    description:
      "Novel multi-armed bandit approach for efficient video segment discovery across distributed edge nodes. Achieved 90% content discovery rate.",
    tags: ["Algorithms", "IoT", "Research"],
    codeSnippet: "python mab_search.py --nodes 50",
    demoOutput:
      "[INIT] 50 Edge Nodes detected.\n[SEARCHING] Running MAB policy...\n[FOUND] Segment 'vid_04' on Node 12.\n[STATS] Discovery Rate: 90% (Optimal).",
  },
  {
    title: "Unified Edge Computing Platform",
    description:
      "Comprehensive edge computing solution integrating video search and streaming. Demonstrated 23% quality improvement and 60% less switching.",
    tags: ["Python", "Edge Computing", "Simulation"],
    codeSnippet: "python run_edge_sim.py --duration 3600",
    demoOutput:
      "[SIMULATION] Starting Edge Platform...\n[METRICS] Quality: +23% | Buffer: -4x\n[SWITCHING] Reduced by 60%.\n[SUCCESS] Simulation complete.",
  },
  {
    title: "Custom NER for PII",
    description:
      "Developed a custom spaCy-based NER model for automated PII detection, achieving 95% precision on enterprise datasets.",
    tags: ["spaCy", "NLP", "PII Detection"],
    codeSnippet: "python detect_pii.py --model 'custom_ner_v1'",
    demoOutput:
      "[LOADING] Custom NER Model...\n[SCANNING] 'enterprise_logs.txt'\n[DETECTED] 3 Entities: NAME, EMAIL, IP\n[PRECISION] 95% on validation set.",
  },
  {
    title: "Post-Quantum Crypto ML",
    description:
      "ML prediction engine for Post-Quantum Cryptographic performance estimation. Achieved 94% accuracy across hardware configs.",
    tags: ["ML", "Cryptography", "Research"],
    codeSnippet: "python predict_pqc.py --algo 'Kyber512'",
    demoOutput:
      "[INPUT] Algorithm: Kyber512, CPU: ARMv8\n[PREDICTING] Cycles: 45000\n[ACCURACY] Model confidence: 94%\n[RESULT] Optimal for edge deployment.",
  },
];
