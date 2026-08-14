import { useState } from "react";
import { GraduationCap, Briefcase, Calendar, Award, BookOpen, Eye, X, FileText, ExternalLink, ShieldCheck } from "lucide-react";
import { EducationItem, InternshipItem } from "../types";
import { ScrambleText } from "./ScrambleText";

export default function EducationInternship() {
  const [isCertModalOpen, setIsCertModalOpen] = useState(false);
  const education = [
    {
      period: "2026 - Continue",
      degree: "Master of Computer Applications (MCA)",
      institution: "Centurion University of Technology & Management (CUTM)",
      description: "Post-graduate program specializing in Cybersecurity.",
      milestones: [
        "Projected course concentration in Advanced Enterprise Network designs and Secure DevSecOps",
        "Focusing on highly scalable distributed core systems and cloud vulnerability orchestration models"
      ],
      active: true,
      icon: GraduationCap
    },
    {
      period: "2023 - 2026",
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "Yuvodaya College of Advanced Technology (8.4 CGPA)",
      description: "Specializing in Computer Applications with a focus on Systems Programming, Networking, Data Structures, and CyberSecurity.",
      milestones: [
        "President of college Cybersecurity & Coding Club",
        "Organized college-level capture-the-flag (CTF) security tournaments",
        "Participate in Paper Publication with own research paper"
      ],
      active: false,
      icon: Award
    },
    {
      period: "2021 - 2023",
      degree: "Higher Secondary (Science)",
      institution: "The Dronacharya School (65% CBSE)",
      description: "Pre-university science program with focus on Physics, Chemistry, Mathematics, and Computer Science fundamentals.",
      milestones: [
        "Secured academic credentials in CBSE board computer application core coursework",
        "Participated in a district-level cybersecurity workshop.",
        "Participated in regional technical quizzes and scientific symposiums"
      ],
      active: false,
      icon: BookOpen
    },
    {
      period: "2009 - 2021",
      degree: "Secondary School",
      institution: "Navjyoti Vidyalaya (84% ICSE)",
      description: "High school education covering computer software applications, mathematics, and science fundamentals.",
      milestones: [
        "Exclusive member of Coding Club",
        "Participated in the Cyber Olympiad and secured Rank 6 at the school level.",
        "Elected team captain for Interschool Coding Competition"
      ],
      active: false,
      icon: GraduationCap
    }
  ];

  const internship: InternshipItem = {
    period: "April 2024 - June 2024",
    role: "Young Innovator Intern",
    organization: "Innovation Challenge 2024",
    description: "Collaborated on security-focused innovative systems engineering projects. Built hardened architecture prototypes and simulated defense algorithms to counteract modern network intrusion threats vectors."
  };

  return (
    <div className="space-y-12 sm:space-y-20 select-none">
      {/* Education section */}
      <section id="education" className="space-y-6 sm:space-y-10 text-left">
        <h2 className="text-2xl md:text-3xl font-extrabold mono tracking-tighter uppercase text-white">
          <ScrambleText text="Education" />
        </h2>
        
        {/* Vertical Timeline container with line overlay */}
        <div className="relative pl-6 sm:pl-10 md:pl-14 space-y-6 sm:space-y-10 before:absolute before:top-8 before:bottom-12 before:left-3 sm:before:left-5 md:before:left-6 before:w-[2px] before:bg-zinc-900/60 pb-2">
          {education.map((edu, idx) => {
            const IconComponent = edu.icon;
            return (
              <div key={idx} className="relative group">
                
                {/* Timeline Floating Circle Badge */}
                <div 
                  className={`absolute -left-3 sm:-left-5 md:-left-8 -translate-x-1/2 top-4 w-7 h-7 sm:w-9 sm:h-9 md:w-11 md:h-11 rounded-full bg-[#0B0B0C] border-2 flex items-center justify-center transition-all duration-300 z-10 shadow-[0_0_15px_rgba(0,0,0,0.6)] ${
                    edu.active 
                      ? "border-[#F97316] text-[#F97316]" 
                      : "border-zinc-800 text-zinc-500 group-hover:border-[#F97316]/50 group-hover:text-[#F97316]"
                  }`}
                >
                  <IconComponent className={`w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5 transition-transform duration-300 group-hover:scale-110 ${edu.active ? "animate-pulse" : ""}`} />
                </div>

                {/* Cyber Card Section */}
                <div className={`p-4 sm:p-6 md:p-8 bg-[#0B0B0C] border rounded-lg group transition-all duration-300 shadow-xl relative overflow-hidden ${
                  edu.active 
                    ? "border-[#F97316]/30 shadow-[0_0_20px_rgba(249,115,22,0.03)]" 
                    : "border-zinc-900 hover:border-zinc-800 hover:shadow-[0_0_25px_rgba(0,0,0,0.4)]"
                }`}>
                  {/* Subtle Glowing overlay for active item */}
                  {edu.active && (
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[#F97316]/5 rounded-bl-full pointer-events-none" />
                  )}

                  {/* Header content: Degree, Institution + Calendar Badge */}
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-4">
                    <div className="space-y-1">
                      <h4 className="text-lg sm:text-xl md:text-2xl font-extrabold text-white group-hover:text-[#F97316] transition-colors tracking-tight leading-snug">
                        {edu.degree}
                      </h4>
                      <p className="text-[#F97316] font-mono text-[11px] sm:text-xs md:text-sm tracking-wide font-bold">
                        {edu.institution}
                      </p>
                    </div>
                    
                    {/* Retro sci-fi Calendar Pill */}
                    <div className={`flex items-center gap-1.5 px-2.5 py-1 font-mono text-[9px] sm:text-[10px] md:text-xs font-bold uppercase rounded-sm select-none shrink-0 self-start sm:self-center border transition-colors ${
                      edu.active 
                        ? "bg-[#F97316]/10 border-[#F97316]/30 text-[#F97316]" 
                        : "bg-zinc-950 border-zinc-900 text-zinc-500 group-hover:border-[#F97316]/20 group-hover:text-[#F97316]"
                    }`}>
                      <Calendar className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                      <span>{edu.period}</span>
                    </div>
                  </div>

                  {/* Brief course specialization details */}
                  <p className="text-zinc-400 text-xs sm:text-sm md:text-base font-light leading-relaxed mt-2.5 sm:mt-4 text-left">
                    {edu.description}
                  </p>

                  {/* Operational system milestones */}
                  <div className="mt-4 pt-4 sm:mt-6 sm:pt-5 border-t border-zinc-900/60">
                    <span className="text-zinc-500 uppercase font-bold text-[9px] sm:text-[10px] tracking-widest block mb-2 sm:mb-3 font-mono select-none">
                      SYSTEM MILESTONES:
                    </span>
                    <div className="space-y-1.5 sm:space-y-2.5">
                      {edu.milestones.map((milestone, mIdx) => (
                        <div key={mIdx} className="flex items-start gap-2 select-text text-left">
                          <span className="text-[#F97316] font-bold font-mono text-[10px] sm:text-xs select-none shrink-0 mt-0.5">[+]</span>
                          <span className="text-zinc-300 font-light text-[11px] sm:text-[12px] md:text-sm leading-relaxed font-mono">
                            {milestone}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Internship section */}
      <section id="internship" className="space-y-6 sm:space-y-10 text-left">
        <h2 className="text-2xl md:text-3xl font-extrabold mono tracking-tighter uppercase text-white">
          <ScrambleText text="Internship" />
        </h2>

        {/* Featured internship block */}
        <div className="p-4 sm:p-6 md:p-8 bg-[#0B0B0C] border border-zinc-900 hover:border-[#F97316]/30 hover:shadow-[0_0_25px_rgba(249,115,22,0.05)] rounded-lg group transition-all duration-300 shadow-2xl relative overflow-hidden">
          {/* Subtle glowing mesh on top corner */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#F97316]/5 rounded-bl-full pointer-events-none" />
          
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 mb-4 sm:mb-6">
            <span className="mono text-[9px] sm:text-[10px] md:text-xs text-[#F97316] font-bold tracking-wider flex items-center gap-1.5 sm:gap-2 bg-[#F97316]/5 border border-[#F97316]/15 px-2.5 py-1 rounded-sm self-start">
              <Calendar className="w-3.5 h-3.5 text-[#F97316]" />
              {internship.period}
            </span>
            <div className="p-1.5 sm:p-2 bg-zinc-950 border border-zinc-900 rounded group-hover:border-[#F97316]/30 transition-colors self-start sm:self-center">
              <Briefcase className="w-4 h-4 sm:w-5 h-5 text-zinc-500 group-hover:text-[#F97316] transition-colors" />
            </div>
          </div>

          <h4 className="text-lg sm:text-xl md:text-2xl font-extrabold text-white mb-1.5 sm:mb-2 group-hover:text-[#F97316] transition-colors tracking-tight">
            {internship.role}
          </h4>
          
          <p className="text-xs sm:text-sm md:text-base font-bold text-[#F97316] mb-3 sm:mb-4 tracking-wide font-mono">
            {internship.organization}
          </p>
          
          <div className="text-xs sm:text-sm md:text-base text-zinc-400 leading-relaxed font-light border-t border-zinc-900/60 pt-4 mt-4 sm:pt-5 sm:mt-5">
            {internship.description}
          </div>

          {/* View Certificate option */}
          <div className="mt-4 pt-4 sm:mt-6 sm:pt-5 border-t border-zinc-900/40 flex justify-between items-center flex-wrap gap-3">
            <span className="text-[9px] sm:text-[10px] mono text-zinc-600 tracking-wider">CREDS_STATUS: CALIBRATED</span>
            <button
              onClick={() => setIsCertModalOpen(true)}
              className="text-[10px] sm:text-xs group/cert bg-zinc-950/80 border border-[#F97316]/30 hover:border-[#F97316] text-[#F97316] hover:text-white font-bold mono px-3 sm:px-4 py-1.5 sm:py-2 rounded-sm transition-all flex items-center gap-1.5 sm:gap-2 select-none hover:shadow-[0_0_15px_rgba(249,115,22,0.15)] cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5 text-[#F97316] group-hover/cert:scale-110 transition-transform" />
              <span>VIEW CERTIFICATE [EXEC]</span>
            </button>
          </div>
        </div>
      </section>

      {/* Immersive Cyber Certificate Verifier Modal */}
      {isCertModalOpen && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 z-50 animate-fade-in select-none">
          <div className="bg-[#0B0B0C] border-2 border-[#F97316]/50 rounded w-full max-w-2xl flex flex-col shadow-[0_0_35px_rgba(249,115,22,0.15)] relative overflow-hidden">
            
            {/* Retro Sci-fi terminal scan lines */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[size:100%_4px] opacity-10 pointer-events-none"></div>

            {/* Glowing Corner decorative brackets */}
            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#F97316] pointer-events-none"></div>
            <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#F97316] pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#F97316] pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#F97316] pointer-events-none"></div>

            {/* Header Toolbar */}
            <div className="flex items-center justify-between px-5 py-4 bg-zinc-950 border-b border-zinc-900 sticky top-0 z-10">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/70 border border-red-600/30"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70 border border-yellow-600/30"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70 border border-emerald-600/30"></span>
                </div>
                <span className="text-zinc-600">|</span>
                <div className="flex items-center gap-2">
                  <FileText className="w-3.5 h-3.5 text-[#F97316]" />
                  <span className="mono text-xs text-[#22C55E] select-none tracking-tight">CREDENTIAL_DECRYPTOR://INTERN_CERT.SH</span>
                </div>
              </div>

              <button 
                onClick={() => setIsCertModalOpen(false)}
                className="p-1 px-2.5 rounded text-zinc-500 hover:text-black hover:bg-[#F97316] border border-zinc-900 hover:border-[#F97316] transition-all mono text-[10px] font-extrabold uppercase flex items-center gap-1.5"
              >
                <X className="w-3.5 h-3.5" />
                <span>CLOSE</span>
              </button>
            </div>

            {/* Scrollable Modal Content */}
            <div className="p-6 md:p-8 space-y-6 overflow-y-auto max-h-[75vh]">
              
              <div className="flex flex-col md:flex-row gap-6 items-center md:items-start text-left">
                {/* Simulated Certificate Graphic Badge */}
                <div className="w-28 h-28 md:w-32 md:h-32 rounded bg-zinc-950 border border-zinc-900 flex flex-col justify-center items-center p-4 text-center shrink-0 relative group shadow-inner mx-auto md:mx-0">
                  <span className="absolute inset-0.5 border border-dashed border-zinc-850 rounded pointer-events-none"></span>
                  <Award className="w-12 h-12 text-[#F97316] mb-1.5 group-hover:scale-110 transition-transform duration-300" />
                  <span className="mono text-[8px] text-zinc-500 font-extrabold uppercase tracking-widest leading-none">INNOV CHALLENGE</span>
                  <span className="mono text-[9px] text-[#22C55E] font-bold mt-1">ISSUED</span>
                </div>

                <div className="space-y-4 flex-1 text-center md:text-left">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono font-bold text-[#F97316] uppercase tracking-wider bg-[#F97316]/5 border border-[#F97316]/20 px-2.5 py-1 rounded inline-block">
                      YOUNG INNOVATOR PROGRAM
                    </span>
                    <h3 className="text-xl md:text-2xl font-extrabold text-white tracking-tight pt-2 uppercase leading-snug">
                      INNOVATION CHALLENGE 2024
                    </h3>
                    <p className="text-[#22C55E] font-mono text-xs font-semibold tracking-wide flex items-center justify-center md:justify-start gap-1.5 mt-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#22C55E]" />
                      STATUS: VALIDATED SECURITY ENVELOPE
                    </p>
                  </div>

                  <p className="text-zinc-400 font-light text-sm leading-relaxed">
                    This decrypted archive stores the verified credentials certifying completion of the Innovation Challenge 2024 cybersecurity systems engineering residency.
                  </p>
                </div>
              </div>

              {/* Decrypted System Specs Row */}
              <div className="space-y-3 bg-zinc-950 p-4 rounded border border-zinc-900 select-text text-left text-xs text-zinc-400 mono font-mono leading-relaxed">
                <div className="flex justify-between gap-4 border-b border-zinc-900/60 pb-2">
                  <span className="text-zinc-500 uppercase">HOLDER_IDENTITY:</span>
                  <span className="text-zinc-200 font-bold">AYUSH DAS</span>
                </div>
                <div className="flex justify-between gap-4 border-b border-zinc-900/60 pb-2">
                  <span className="text-zinc-500 uppercase">ROLE_DESIGNATION:</span>
                  <span className="text-[#F97316] font-bold">YOUNG INNOVATOR INTERN</span>
                </div>
                <div className="flex justify-between gap-4 border-b border-zinc-900/60 pb-2">
                  <span className="text-zinc-500 uppercase">HOST_ORGANIZATION:</span>
                  <span className="text-zinc-200 font-bold">INNOVATION CHALLENGE 2024</span>
                </div>
                <div className="flex justify-between gap-4 border-b border-zinc-900/60 pb-2">
                  <span className="text-zinc-500 uppercase">SESSION_SPAN:</span>
                  <span className="text-zinc-200">April 2024 - June 2024</span>
                </div>
                <div className="flex justify-between gap-4 border-b border-zinc-900/60 pb-2">
                  <span className="text-zinc-500 uppercase">SHA256_INTEGRITY:</span>
                  <span className="text-[#22C55E] font-bold truncate max-w-[200px] sm:max-w-xs select-all">8f63ab81a7079944fcb2b938f65eb009ce43dbcc4</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-zinc-500 uppercase">VERIFICATION_STAMP:</span>
                  <span className="text-[#22C55E] font-semibold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-pulse"></span>
                    VERIFIED_SEC_STAMP
                  </span>
                </div>
              </div>

              {/* Footer row buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-zinc-900">
                <a 
                  href="/certificates/internship_certificate.jpeg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-zinc-950 hover:bg-[#F97316] text-[#F97316] hover:text-black border border-[#F97316]/30 hover:border-[#F97316] font-extrabold py-3 rounded-sm text-center transition-all uppercase flex items-center justify-center gap-1.5 shadow-[0_0_12px_rgba(249,115,22,0.05)] text-xs mono select-none cursor-pointer"
                >
                  <ExternalLink className="w-4 h-4 shrink-0" />
                  OPEN FULL CERTIFICATE [PDF]
                </a>
                <button 
                  onClick={() => setIsCertModalOpen(false)}
                  className="flex-1 bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-white font-bold py-3 rounded-sm transition-all uppercase text-xs mono select-none cursor-pointer"
                >
                  DISMISS DECRYPTOR
                </button>
              </div>

            </div>

          </div>
        </div>
      )}
    </div>
  );
}
