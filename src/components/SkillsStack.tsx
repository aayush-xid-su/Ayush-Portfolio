import { Code, Shield, Wrench, ChevronRight, Cloud, Brain, Terminal } from "lucide-react";
import { SkillCategory } from "../types";
import { ScrambleText } from "./ScrambleText";

export default function SkillsStack() {
  const categories: SkillCategory[] = [
    {
      category: "LANGUAGES & WEB",
      iconName: "Code",
      items: [
        { name: "Python / Java", level: "Expert" },
        { name: "C / C++", level: "Advanced" },
        { name: "JavaScript / TS", level: "Advanced" },
        { name: "HTML / CSS", level: "Advanced" },
        { name: "Flask Framework", level: "Intermediate" }
      ]
    },
    {
      category: "CYBERSECURITY & RECON",
      iconName: "Shield",
      items: [
        { name: "Ethical Hacking", level: "Active" },
        { name: "Penetration Testing", level: "Core" },
        { name: "OSINT Analysis", level: "Advanced" },
        { name: "Network Forensics", level: "Core" },
        { name: "Vulnerability Assessment", level: "Active" }
      ]
    },
    {
      category: "DEVOPS, CLOUD & OS",
      iconName: "Cloud",
      items: [
        { name: "Linux / Bash", level: "Expert" },
        { name: "Docker / Containers", level: "Advanced" },
        { name: "AWS Cloud", level: "Intermediate" },
        { name: "CI/CD Pipelines", level: "Advanced" },
        { name: "Git / GitHub", level: "Active" }
      ]
    },
    {
      category: "AI, ML & HARDWARE",
      iconName: "Brain",
      items: [
        { name: "TensorFlow", level: "Intermediate" },
        { name: "OpenCV", level: "Advanced" },
        { name: "Pandas / NumPy", level: "Advanced" },
        { name: "Arduino / Embedded", level: "Intermediate" },
        { name: "Data Visualization", level: "Core" }
      ]
    }
  ];

  const toolsList = [
    "Wireshark",
    "Nmap",
    "Burp Suite",
    "Git / GitHub",
    "Power BI",
    "Excel",
    "VS Code",
    "Metasploit",
    "Postman",
    "SQLMap"
  ];

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case "Code":
        return <Code className="w-4 h-4 text-[#F97316]" />;
      case "Shield":
        return <Shield className="w-4 h-4 text-[#F97316]" />;
      case "Cloud":
        return <Cloud className="w-4 h-4 text-[#F97316]" />;
      case "Brain":
        return <Brain className="w-4 h-4 text-[#F97316]" />;
      default:
        return <Terminal className="w-4 h-4 text-[#F97316]" />;
    }
  };

  return (
    <section id="skills" className="space-y-12">
      {/* Title block */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <h2 className="text-2xl md:text-3xl font-extrabold mono tracking-tighter uppercase text-white">
            <ScrambleText text="Tech Stack" />
          </h2>
          <p className="text-zinc-500">Core competencies, DevOps infrastructure, AI/ML, and security toolkit.</p>
        </div>
        <div className="h-px bg-zinc-800 flex-grow mx-8 hidden md:block"></div>
      </div>

      {/* Grid container */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Dynamic Skill categories */}
        {categories.map((cat, index) => (
          <div key={index} className="space-y-5 bg-[#101010] p-5 border border-zinc-800/80 rounded hover:border-[#F97316]/30 transition-all">
            <h3 className="mono text-xs font-bold text-[#F97316] tracking-wider flex items-center gap-2 pb-2 border-b border-zinc-800/60">
              {getCategoryIcon(cat.iconName)}
              {cat.category}
            </h3>

            <div className="space-y-2.5">
              {cat.items.map((item, itemIdx) => (
                <div 
                  key={itemIdx}
                  className="group flex items-center p-3 bg-[#161616] border border-zinc-800/60 hover:border-[#F97316]/40 hover:bg-[#F97316]/5 transition-all duration-300 rounded"
                >
                  <div className="flex items-center gap-2">
                    <ChevronRight className="w-3.5 h-3.5 text-[#F97316] opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 transition-all shrink-0" />
                    <span className="text-xs sm:text-sm font-medium text-zinc-300 group-hover:text-white transition-colors">
                      {item.name}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Static Tools category banner */}
      <div className="p-6 bg-[#101010] border border-zinc-800/80 rounded space-y-4">
        <h3 className="mono text-xs font-bold text-[#F97316] tracking-wider flex items-center gap-2">
          <Wrench className="w-4 h-4 text-[#F97316]" />
          ADDITIONAL TOOLS & UTILITIES
        </h3>

        <div className="flex flex-wrap gap-2.5">
          {toolsList.map((tool, index) => (
            <span 
              key={index}
              className="px-3.5 py-2 bg-[#161616] border border-zinc-800/80 hover:border-[#F97316]/40 hover:text-[#F97316] transition-all duration-300 text-xs text-zinc-400 font-semibold mono rounded"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
