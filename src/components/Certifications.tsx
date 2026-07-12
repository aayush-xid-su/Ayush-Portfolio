import { useState } from "react";
import { BadgeCheck, Eye, X, Award, ShieldAlert, Cpu } from "lucide-react";
import { Certification } from "../types";
import { GlareHover } from "./GlareHover";
import { ScrambleText } from "./ScrambleText";
import { certifications as allCertifications } from "../data/certifications";

export default function Certifications() {
  const [activeCert, setActiveCert] = useState<Certification | null>(null);

  const certifications = allCertifications.slice(0, 4);

  return (
    <section id="certifications" className="space-y-12">
      <h2 className="text-2xl md:text-3xl font-extrabold mono tracking-tighter uppercase text-white">
        <ScrambleText text="Certifications" />
      </h2>

      {/* Grid of Certifications */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
        {certifications.map((cert) => (
          <GlareHover 
            key={cert.id} 
            className="rounded-xl flex w-full h-[270px] sm:h-[320px] group relative"
            duration={600}
          >
            <div className="bg-[#131313] border border-zinc-800/80 hover:border-[#F97316]/50 rounded-xl flex flex-col justify-between w-full h-full p-3.5 sm:p-6 shadow-xl hover:shadow-[0_0_25px_rgba(249,115,22,0.1)] transition-all">
              {/* Header */}
              <div className="space-y-1 sm:space-y-2">
                <div className="flex items-center justify-between">
                  <span className="mono text-[8px] sm:text-[9px] text-zinc-500 uppercase tracking-widest font-bold">SEC_CERT</span>
                  <span className="px-1.5 py-0.5 text-[8px] sm:text-[9px] uppercase font-bold tracking-wider mono text-[#F97316] bg-[#F97316]/5 border border-[#F97316]/20 rounded">
                    VERIFIED
                  </span>
                </div>
                <h3 className="text-xs sm:text-base font-extrabold text-white tracking-tight leading-snug line-clamp-2 min-h-[32px] sm:min-h-[48px] pt-1">
                  {cert.title}
                </h3>
                <p className="text-[9px] sm:text-xs text-[#F97316] font-mono font-bold tracking-tight uppercase truncate">
                  {cert.issuer}
                </p>
              </div>

              {/* Content items */}
              <div className="flex flex-col gap-1.5 sm:gap-2.5 pt-2 sm:pt-4 border-t border-zinc-900/60 my-1 sm:my-2">
                <div className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs text-zinc-400">
                  <svg viewBox="0 0 15 15" fill="none" className="text-[#22C55E] shrink-0 w-3 h-3 sm:w-3.5 sm:h-3.5">
                    <path
                      d="M12.5 3.5L6 10L2.5 6.5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="truncate">SHA-256 Match</span>
                </div>
                <div className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs text-zinc-400">
                  <svg viewBox="0 0 15 15" fill="none" className="text-[#22C55E] shrink-0 w-3 h-3 sm:w-3.5 sm:h-3.5">
                    <path
                      d="M12.5 3.5L6 10L2.5 6.5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="font-mono text-[8px] sm:text-[10px] text-zinc-500 truncate">ID: {cert.userCode}</span>
                </div>
                <div className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs text-zinc-400">
                  <svg viewBox="0 0 15 15" fill="none" className="text-[#22C55E] shrink-0 w-3 h-3 sm:w-3.5 sm:h-3.5">
                    <path
                      d="M12.5 3.5L6 10L2.5 6.5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="truncate font-mono text-[8px] sm:text-[10px] text-zinc-500">Verified Node</span>
                </div>
              </div>

              {/* Footer Button */}
              <div className="pt-2 sm:pt-3">
                <button 
                  onClick={() => setActiveCert(cert)}
                  className="w-full bg-zinc-950/80 border border-zinc-800 hover:border-[#F97316] hover:text-white hover:bg-[#F97316]/5 text-zinc-400 font-extrabold py-2 sm:py-2.5 rounded-md sm:rounded-lg text-[9px] sm:text-xs uppercase transition-all duration-300 mono cursor-pointer"
                >
                  RUN VERIFIER
                </button>
              </div>
            </div>
          </GlareHover>
        ))}
      </div>

      <div className="flex justify-center pt-6">
        <a 
          href="#all-certifications"
          className="group flex items-center gap-3 px-8 py-4 border border-zinc-800 hover:border-[#F97316] text-[#F97316] hover:text-white font-extrabold mono text-xs uppercase bg-zinc-950/60 hover:bg-[#F97316]/5 transition-all duration-300 rounded shadow-[0_0_15px_rgba(249,115,22,0.05)] hover:-translate-y-1"
        >
          <span>View More Certifications</span>
          <Award className="w-4 h-4 text-[#F97316] group-hover:rotate-12 transition-transform duration-300" />
        </a>
      </div>

      {/* Verification Modal / Drawer */}
      {activeCert && (
        <div data-lenis-prevent className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div data-lenis-prevent className="bg-[#131313] border border-zinc-800 rounded-lg max-w-md w-full overflow-hidden shadow-2xl mono text-xs">
            {/* Header */}
            <div className="flex items-center justify-between p-4 bg-zinc-950 border-b border-zinc-900">
              <span className="text-zinc-400 font-bold tracking-tight">credential_verify.sh</span>
              <button 
                onClick={() => setActiveCert(null)}
                className="text-zinc-500 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Document / Verification Body */}
            <div className="p-6 space-y-5">
              <div className="flex items-center gap-3">
                <Award className="w-10 h-10 text-[#22C55E]" />
                <div>
                  <h3 className="text-sm font-bold text-white uppercase">{activeCert.issuer}</h3>
                  <p className="text-[11px] text-[#22C55E]">CERTIFICATE VALIDATED // SHA-256 MATCH</p>
                </div>
              </div>

              <div className="space-y-3 bg-black/40 p-4 rounded border border-zinc-900">
                <div className="flex justify-between gap-4">
                  <span className="text-zinc-500 shrink-0 uppercase">Program:</span>
                  <span className="text-zinc-300 font-bold text-right">{activeCert.title}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500 uppercase">Holder:</span>
                  <span className="text-zinc-300 font-bold">AYUSH DAS</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-zinc-500 shrink-0 uppercase font-bold text-zinc-500">Enrolment Code:</span>
                  <span className="text-[#22C55E] font-extrabold text-right font-mono break-all">{activeCert.enrolmentCode}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-zinc-500 shrink-0 uppercase font-bold text-zinc-500">User Code:</span>
                  <span className="text-[#F97316] font-extrabold text-right font-mono break-all">{activeCert.userCode}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500 uppercase">Status:</span>
                  <span className="text-[#22C55E] font-semibold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-pulse"></span>
                    VERIFIED_NODE
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a 
                  href={activeCert.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-[#F97316] hover:bg-[#ff8a3d] text-black font-extrabold py-3 rounded text-center transition-all uppercase flex items-center justify-center gap-1.5 shadow-[0_0_15px_rgba(249,115,22,0.15)]"
                >
                  <Eye className="w-4 h-4" />
                  View Certificate
                </a>
                <button 
                  onClick={() => setActiveCert(null)}
                  className="flex-1 bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-white font-bold py-3 rounded transition-all uppercase"
                >
                  Close Verifier
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
