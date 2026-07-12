import { useState } from "react";
import { Shield, BookOpen, Radio, BarChart3, ExternalLink, Filter, Cpu, Database, ArrowRight, Globe, Lock, Code } from "lucide-react";
import { Project } from "../types";
import { ScrambleText } from "./ScrambleText";
import ScrollStack, { ScrollStackItem } from "./ScrollStack";
import { projects as allProjects } from "../data/projects";

export default function Projects() {
  const [selectedType, setSelectedType] = useState<string>("ALL");

  const projectList = allProjects.slice(0, 4);

  const filteredProjects = selectedType === "ALL" 
    ? projectList 
    : projectList.filter(p => p.type === selectedType);

  function renderIcon(iconName: string) {
    const props = { className: "text-[#F97316] w-8 h-8 md:w-10 md:h-10 glow-text-orange" };
    switch (iconName) {
      case "Shield": return <Shield {...props} />;
      case "BookOpen": return <BookOpen {...props} />;
      case "Radio": return <Radio {...props} />;
      case "BarChart3": return <BarChart3 {...props} />;
      case "Lock": return <Lock {...props} />;
      case "Code": return <Code {...props} />;
      default: return <Cpu {...props} />;
    }
  }

  return (
    <section id="projects" className="space-y-12">
      {/* Section title header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <h2 className="text-2xl md:text-3xl font-extrabold mono tracking-tighter uppercase text-white">
            <ScrambleText text="Selected Projects" />
          </h2>
          <p className="text-zinc-500 font-normal">Documented security research and tool development.</p>
        </div>
        
        {/* Horizontal dividing line */}
        <div className="h-px bg-zinc-800 flex-grow mx-8 hidden md:block"></div>
        
        {/* Filter Toolbar */}
        <div className="flex flex-wrap items-center gap-1 sm:gap-1.5 bg-zinc-950 p-1 rounded border border-zinc-900 mono text-[9px] sm:text-[10px] w-full md:w-auto overflow-x-auto">
          {["ALL", "SECURITY", "RESEARCH", "NETWORK", "ANALYTICS"].map((type) => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`px-2.5 py-1.5 rounded transition-all font-bold ${
                selectedType === type
                  ? "bg-[#F97316] text-black"
                  : "text-zinc-400 hover:text-white hover:bg-zinc-900"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Projects layout block with stack effect */}
      {filteredProjects.length > 0 ? (
        <ScrollStack 
          useWindowScroll={true} 
          itemDistance={80} 
          baseScale={0.92} 
          itemScale={0.02} 
          itemStackDistance={20} 
          stackPosition="12%"
        >
          {filteredProjects.map((project) => (
            <ScrollStackItem 
              key={project.id}
              itemClassName="mb-10"
            >
              <div 
                className="grid md:grid-cols-12 gap-8 lg:gap-10 items-stretch group relative bg-[#131313] border border-zinc-800/80 hover:border-[#F97316]/40 p-6 md:p-8 lg:p-10 rounded-lg transition-all duration-300 shadow-xl glow-border-orange"
              >
                {/* Left side screen simulation preview or project image */}
                <div className="md:col-span-5 relative overflow-hidden rounded bg-zinc-950 border border-zinc-900 group-hover:border-zinc-800 transition-colors flex items-center justify-center min-h-[220px] md:min-h-[300px] lg:min-h-[360px] xl:min-h-[400px]">
                  <img 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-all duration-700 min-h-[220px] md:min-h-[300px] lg:min-h-[360px] xl:min-h-[400px]" 
                    src={project.image}
                    referrerPolicy="no-referrer"
                  />
                  {/* Scanline overlay custom to retro terminal image mockup */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 pointer-events-none"></div>
                  <div className="absolute top-2 right-2 px-2 py-0.5 bg-black/80 border border-zinc-800 rounded mono text-[9px] text-[#22C55E]">
                    LIVE_NODE
                  </div>
                </div>

                {/* Right side project details information */}
                <div className="md:col-span-7 flex flex-col justify-between py-3 md:py-4 space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-white group-hover:text-[#F97316] transition-colors tracking-tight">
                      {project.title}
                    </h3>
                    
                    <p className="text-zinc-300 text-sm md:text-base lg:text-lg leading-relaxed font-light">
                      {project.description}
                    </p>

                    {/* Technologies label chips */}
                    <div className="flex flex-wrap gap-2.5 pt-1">
                      {project.tags.map((tag, idx) => (
                        <span 
                          key={idx}
                          className="px-3 py-1.5 text-xs uppercase font-extrabold tracking-wider mono text-[#F97316] bg-[#F97316]/5 border border-[#F97316]/20 rounded-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-4 pt-2">
                    <a
                      href={project.liveUrl || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-[#F97316] text-[#F97316] hover:bg-[#F97316] hover:text-black font-extrabold mono text-xs uppercase transition-all duration-300 rounded shadow-[0_0_10px_rgba(249,115,22,0.05)] hover:shadow-[0_0_15px_rgba(249,115,22,0.15)] text-center cursor-pointer"
                    >
                      <Globe className="w-4 h-4" />
                      View Live
                    </a>
                    <a
                      href={project.githubUrl || "https://github.com/aayush-xid-su"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-zinc-800 hover:border-white text-zinc-400 hover:text-white font-extrabold mono text-xs uppercase bg-zinc-950/65 transition-all duration-300 rounded text-center cursor-pointer"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Source Code
                    </a>
                  </div>
                </div>
              </div>
            </ScrollStackItem>
          ))}
        </ScrollStack>
      ) : (
        <div className="text-center py-12 border border-dashed border-zinc-800 rounded bg-zinc-950/20">
          <Database className="w-8 h-8 text-zinc-600 mx-auto mb-3" />
          <p className="mono text-xs text-zinc-500">NO PROJECTS FOUND IN THIS INSTANCE.</p>
        </div>
      )}

      <div className="flex justify-center pt-16 pb-8 relative z-50">
        <a 
          href="#all-projects"
          className="group flex items-center gap-3 px-8 py-4 border border-zinc-800 hover:border-[#F97316] text-[#F97316] hover:text-white font-extrabold mono text-xs uppercase bg-zinc-950/60 hover:bg-[#F97316]/5 transition-all duration-300 rounded shadow-[0_0_15px_rgba(249,115,22,0.05)] hover:-translate-y-1"
        >
          <span>View More Projects</span>
          <ArrowRight className="w-4 h-4 text-[#F97316] group-hover:translate-x-1.5 transition-transform duration-300" />
        </a>
      </div>
    </section>
  );
}
