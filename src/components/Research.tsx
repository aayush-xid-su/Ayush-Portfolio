import { FileText, ArrowRight, Brain, Github } from "lucide-react";
import { JointResearch } from "../types";
import { ScrambleText } from "./ScrambleText";

export default function Research() {
  const publication: JointResearch = {
    title: "Prediction of Cyber Attacks using Data Science",
    authors: "Ayush Das",
    journal: "International Security Science Research",
    date: "2026",
    description: "Developed predictive models to identify potential cyber attacks using advanced data science and ML techniques. This research focuses on proactive threat mitigation through behavioral analysis.",
  };

  return (
    <section id="research" className="space-y-12">
      <h2 className="text-2xl md:text-3xl font-extrabold mono tracking-tighter uppercase text-white">
        <ScrambleText text="Latest Research" />
      </h2>

      {/* Hero card container */}
      <div className="p-8 bg-zinc-950/20 border border-zinc-800 hover:border-[#F97316]/40 rounded-lg relative overflow-hidden group transition-all duration-300 shadow-2xl">
        {/* Microscope / Cyber Brain background watermark */}
        <div className="absolute top-4 right-4 p-4 opacity-5 group-hover:opacity-10 transition-opacity duration-300 select-none pointer-events-none">
          <Brain className="w-40 h-40 text-[#F97316]" />
        </div>

        <div className="relative z-10 space-y-4">
          <div className="flex items-center gap-2 mb-3">
            <FileText className="w-5 h-5 text-[#F97316]" />
            <span className="font-bold text-xs mono text-[#F97316] tracking-widest uppercase">
              RESEARCH PUBLICATION &bull; {publication.date}
            </span>
          </div>

          <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight leading-snug max-w-3xl">
            {publication.title}
          </h3>

          <p className="text-zinc-400 text-sm md:text-base leading-relaxed max-w-2xl font-light">
            {publication.description}
          </p>

          <div className="pt-4 flex flex-wrap gap-x-6 gap-y-3">
            <a 
              className="inline-flex items-center gap-2 text-xs font-bold mono text-[#F97316] hover:text-[#ff8a3d] transition-colors group/pub" 
              href="/research-paper.pdf"
              download="Ayush_Das_Research_Paper.pdf"
            >
              VIEW FULL PUBLICATION 
              <ArrowRight className="w-4 h-4 text-[#F97316] group-hover/pub:translate-x-1.5 transition-transform" />
            </a>

            <a 
              className="inline-flex items-center gap-2 text-xs font-bold mono text-zinc-400 hover:text-white transition-colors" 
              href="https://github.com/ayush-xid-su/cyber-attack-prediction"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="w-4 h-4" />
              VIEW SOURCE CODE
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
