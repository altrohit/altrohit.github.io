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
} from "lucide-react";

import ProjectCard from "@/components/ui/ProjectCard";
import ChatWidget from "@/components/ChatWidget";

export default function Home() {
  return (
    <main className="min-h-screen bg-void-slate relative overflow-hidden font-sans selection:bg-electric-teal selection:text-void-slate">
      <ParticleBackground />
      <Navbar />
      <ChatWidget />

      <div className="pt-32 pb-20 px-6">
        <BentoGrid className="max-w-4xl mx-auto md:auto-rows-[20rem]">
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
    </main>
  );
}

const items = [
  {
    title: "Rohit Gupta",
    description: (
      <span className="text-sm">
        AI Researcher & GenAI Engineer.
        <br />
        Specializing in Multi-Agent Systems & Large Language Models.
      </span>
    ),
    header: (
      <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-panel-grey to-void-slate border border-white/10 p-6 flex-col justify-end">
        <h1 className="text-4xl md:text-6xl font-bold text-starlight mb-4">
          Building the <span className="text-electric-teal">Agentic</span> Future.
        </h1>
      </div>
    ),
    icon: <Terminal className="h-4 w-4 text-neutral-500" />,
    className: "md:col-span-2 md:row-span-2",
  },
  {
    title: "Current Focus",
    description: "Building Multi-Agent Systems with CrewAI.",
    header: (
      <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-panel-grey border border-white/10 flex-col items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-electric-teal/5 animate-pulse" />
        <Activity className="h-12 w-12 text-terminal-green animate-bounce" />
      </div>
    ),
    icon: <Cpu className="h-4 w-4 text-neutral-500" />,
    className: "md:col-span-1",
  },
  {
    title: "Key Metrics",
    description: "1 Patent Granted | 95% NER Precision",
    header: (
      <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-panel-grey border border-white/10 flex-col items-center justify-center">
        <div className="text-3xl font-mono font-bold text-electric-teal">
          95%
        </div>
        <div className="text-xs text-muted-grey uppercase tracking-wider mt-1">
          NER Precision
        </div>
      </div>
    ),
    icon: <Award className="h-4 w-4 text-neutral-500" />,
    className: "md:col-span-1",
  },
  {
    title: "Connect",
    description: (
      <div className="flex gap-4 mt-2 z-20 relative">
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-electric-teal transition-colors"
        >
          <Github className="h-5 w-5" />
        </a>
        <a
          href="https://linkedin.com"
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
    className: "md:col-span-3 md:row-span-1", // Spanning full width at bottom
  },
];

const projects = [
  {
    title: "PII Detection System",
    description:
      "High-precision Named Entity Recognition (NER) system for detecting Personally Identifiable Information in unstructured text.",
    tags: ["Python", "Transformers", "Spacy"],
    codeSnippet: "python detect_pii.py --input 'user_data.txt'",
    demoOutput:
      "[SUCCESS] Loaded NER model (v2.4)\n[PROCESSING] Scanning 'user_data.txt'...\n[DETECTED] 3 PII entities found:\n  - NAME: 'Rohit Gupta' (0.98)\n  - LOC: 'Pune, India' (0.95)\n  - EMAIL: 'rohit@example.com' (0.99)\n[INFO] Privacy score: 98%",
  },
  {
    title: "Multi-Agent Research Assistant",
    description:
      "A crew of AI agents that collaboratively research, summarize, and write reports on complex topics.",
    tags: ["CrewAI", "LangChain", "GPT-4"],
    codeSnippet: "crewai run --task 'Analyze Quantum Computing'",
    demoOutput:
      "[AGENT: Researcher] Searching ArXiv for latest papers...\n[AGENT: Analyst] Found 15 relevant papers. Synthesizing key findings...\n[AGENT: Writer] Drafting report structure...\n[SUCCESS] Report generated: 'Quantum_Analysis.md'",
  },
  {
    title: "Video Streaming Optimizer",
    description:
      "Adaptive bitrate streaming algorithm optimization using reinforcement learning.",
    tags: ["PyTorch", "Reinforcement Learning", "FFmpeg"],
    codeSnippet: "python train_rl_agent.py --env 'Streaming-v0'",
    demoOutput:
      "[EPOCH 100] Reward: 45.2\n[EPOCH 200] Reward: 89.5\n[INFO] Agent converged.\n[TEST] Buffer Ratio: 0.5% (Improved by 40%)\n[SUCCESS] Model saved to 'rl_model.pth'",
  },
];
