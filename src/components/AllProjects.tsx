import { useState, useMemo } from "react";
import { 
  Shield, BookOpen, Radio, BarChart3, ExternalLink, 
  Search, ArrowLeft, Terminal, Cpu, Database, 
  Lock, Eye, Code, Globe, HelpCircle 
} from "lucide-react";
import { Project } from "../types";
import { projects as allProjects } from "../data/projects";

export default function AllProjects() {
  const [selectedType, setSelectedType] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const projectList = allProjects;

  const filteredProjects = useMemo(() => {
    return projectList.filter(project => {
      const matchType = selectedType === "ALL" || project.type === selectedType;
      const matchSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          project.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchType && matchSearch;
    });
  }, [selectedType, searchQuery]);

  function renderIcon(iconName: string) {
    const props = { className: "text-[#F97316] w-8 h-8 glow-text-orange" };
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
    <div className="space-y-10 animate-fade-in py-6">
      {/* Back Button and Title */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-zinc-800 pb-6">
        <div className="flex items-center gap-3">
          <a 
            href="#"
            className="flex items-center gap-2 px-3 py-1.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-[#F97316] transition-colors mono text-xs uppercase"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#F97316]" />
            Return to Terminal
          </a>
        </div>
        
        <div className="mono text-[10px] text-zinc-500 bg-zinc-950 px-2 py-1 border border-zinc-900 rounded">
          STATUS: <span className="text-[#22C55E]">QUERYING_ALL_NODES_OK</span>
        </div>
      </div>

      {/* Hero Header */}
      <div className="space-y-4">
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight uppercase mono text-white">
          <span className="text-[#F97316]">AYUSH_DAS</span> / PROJECTS_ARCHIVE
        </h1>
        <p className="text-zinc-400 text-base max-w-2xl font-light">
          A comprehensive database documenting malware testbeds, behavioral monitors, penetration scanning scripts, data analytics tools, and network sniffers developed across projects.
        </p>
      </div>

      {/* Search and Filters row */}
      <div className="grid md:grid-cols-12 gap-4 items-center">
        {/* Search Input */}
        <div className="md:col-span-5 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input 
            type="text" 
            placeholder="Search by keyword, tool, or stack..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-zinc-950 border border-zinc-900 focus:border-[#F97316] rounded py-2 px-10 text-xs mono text-white outline-none placeholder:text-zinc-600 transition-colors"
          />
        </div>

        {/* Filters spacer */}
        <div className="md:col-span-1"></div>

        {/* Categories filters */}
        <div className="md:col-span-6 flex flex-wrap gap-1 bg-zinc-950 p-1 rounded border border-zinc-900 mono text-[10px] justify-start md:justify-end">
          {["ALL", "SECURITY", "RESEARCH", "NETWORK", "ANALYTICS", "FUN"].map((type) => (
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

      {/* Grid List representation */}
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 pt-6">
        {filteredProjects.map((project) => (
          <div 
            key={project.id}
            className="flex flex-col justify-between bg-[#131313] border border-zinc-800/80 hover:border-[#F97316]/40 p-6 md:p-8 rounded-lg transition-all duration-300 shadow-xl group relative overflow-hidden"
          >
            {/* Visual simulation box */}
            <div className="space-y-5">
              <div className="relative overflow-hidden rounded bg-zinc-950 border border-zinc-900 aspect-video md:min-h-[220px] flex items-center justify-center">
                <img 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-all duration-700" 
                  src={project.image}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-3 right-3 px-2.5 py-1 bg-[#F97316]/10 text-[#F97316] border border-[#F97316]/30 rounded mono text-[9px] uppercase font-bold">
                  {project.type}
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-2xl font-extrabold text-white group-hover:text-[#F97316] transition-colors mono">
                  {project.title}
                </h3>
                <p className="text-zinc-300 text-sm leading-relaxed font-light line-clamp-3">
                  {project.description}
                </p>

                {/* Technologies label chips */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {project.tags.map((tag, idx) => (
                    <span 
                      key={idx}
                      className="px-2.5 py-1.5 text-[10px] uppercase font-extrabold tracking-wider mono text-zinc-400 bg-zinc-950 border border-zinc-900 rounded-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom action row with buttons */}
            <div className="space-y-4 pt-5 border-t border-zinc-900/40 mt-5">
              <div className="flex items-center justify-between">
                <span className="mono text-[10px] text-[#22C55E] flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-[#22C55E] rounded-full animate-ping"></span>
                  STABLE_BUILD
                </span>
                <span className="mono text-[9px] text-zinc-600">IP_SEC: ALLOW_ALL</span>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1 font-bold">
                <a
                  href={project.liveUrl || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-3 border border-[#F97316] text-[#F97316] hover:bg-[#F97316] hover:text-black mono text-xs uppercase transition-all duration-300 rounded shadow-[0_0_10px_rgba(249,115,22,0.03)] cursor-pointer text-center font-extrabold"
                >
                  <Globe className="w-4 h-4" />
                  View Live
                </a>
                <a
                  href={project.githubUrl || "https://github.com/aayush-xid-su"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-3 border border-zinc-800 hover:border-white text-zinc-400 hover:text-white mono text-xs uppercase bg-zinc-950/65 transition-all duration-300 rounded cursor-pointer text-center font-extrabold"
                >
                  <ExternalLink className="w-4 h-4" />
                  Source Code
                </a>
              </div>
            </div>
          </div>
        ))}

        {filteredProjects.length === 0 && (
          <div className="col-span-2 text-center py-16 border border-dashed border-zinc-800 rounded bg-zinc-950/20">
            <Database className="w-10 h-10 text-zinc-600 mx-auto mb-3" />
            <p className="mono text-xs text-zinc-500">NO ARCHIVES FOUND CORRESPONDING TO "{searchQuery.toUpperCase()}"</p>
          </div>
        )}
      </div>

      {/* Bottom status signature */}
      <div className="text-center py-6 border-t border-zinc-900 text-zinc-600 font-mono text-[9px]">
        AYUSH_DAS // SECURE ENGINE NODE COMPLIANT // NO RECORDS REMAIN SECRETS
      </div>
    </div>
  );
}
