import { useState, useMemo } from "react";
import { BadgeCheck, Eye, X, Award, Search, ArrowLeft, ShieldCheck, Database, Filter } from "lucide-react";
import { Certification } from "../types";
import { GlareHover } from "./GlareHover";
import { certifications as allCertifications } from "../data/certifications";

export default function AllCertifications() {
  const [activeCert, setActiveCert] = useState<Certification | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIssuer, setSelectedIssuer] = useState("ALL");

  const certifications = allCertifications;

  const filteredCerts = useMemo(() => {
    return certifications.filter((cert) => {
      const matchesSearch = cert.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            cert.issuer.toLowerCase().includes(searchQuery.toLowerCase());
      
      const issuerGroup = selectedIssuer === "ALL" || 
                          (selectedIssuer === "FORAGE" && cert.issuer.includes("(Forage)")) ||
                          (selectedIssuer === "INDUSTRY" && !cert.issuer.includes("(Forage)"));
      
      return matchesSearch && issuerGroup;
    });
  }, [searchQuery, selectedIssuer]);

  return (
    <div className="space-y-10 animate-fade-in py-6">
      {/* Back Button */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-zinc-800 pb-6">
        <div>
          <a 
            href="#"
            className="flex items-center gap-2 px-3 py-1.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-[#F97316] transition-colors mono text-xs uppercase"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#F97316]" />
            Return to Terminal
          </a>
        </div>
        
        <div className="mono text-[10px] text-zinc-500 bg-zinc-950 px-2 py-1 border border-zinc-900 rounded">
          DECRYPT_STATUS: <span className="text-[#22C55E]">ALL_CREDENTIALS_VERIFIED</span>
        </div>
      </div>

      {/* Header Description */}
      <div className="space-y-4">
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight uppercase mono text-white">
          <span className="text-[#F97316]">AYUSH_DAS</span> / CREDENTIALS
        </h1>
        <p className="text-zinc-400 text-base max-w-2xl font-light">
          A secure verification module and public ledger documenting cybersecurity training, certifications, and technical completions issued by global security and cloud organizations.
        </p>
      </div>

      {/* Search and Categories row */}
      <div className="grid md:grid-cols-12 gap-4 items-center">
        {/* Search Input */}
        <div className="md:col-span-5 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input 
            type="text" 
            placeholder="Search credentials by title or issuer..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-zinc-950 border border-zinc-900 focus:border-[#F97316] rounded py-2 px-10 text-xs mono text-white outline-none placeholder:text-zinc-600 transition-colors"
          />
        </div>

        {/* Spacer */}
        <div className="md:col-span-1"></div>

        {/* Issuer Filters */}
        <div className="md:col-span-6 flex flex-wrap gap-1 bg-zinc-950 p-1 rounded border border-zinc-900 mono text-[10px] justify-start md:justify-end">
          {[
            { id: "ALL", name: "ALL CREDENTIALS" },
            { id: "FORAGE", name: "FORAGE SIMULATIONS" },
            { id: "INDUSTRY", name: "INDUSTRY CERT_UNITS" }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setSelectedIssuer(item.id)}
              className={`px-2.5 py-1.5 rounded transition-all font-bold ${
                selectedIssuer === item.id
                  ? "bg-[#F97316] text-black"
                  : "text-zinc-400 hover:text-white hover:bg-zinc-900"
              }`}
            >
              {item.name}
            </button>
          ))}
        </div>
      </div>

      {/* Certifications list representation */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
        {filteredCerts.map((cert) => (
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

        {filteredCerts.length === 0 && (
          <div className="col-span-full text-center py-16 border border-dashed border-zinc-800 rounded bg-zinc-950/20">
            <Database className="w-10 h-10 text-zinc-600 mx-auto mb-3" />
            <p className="mono text-xs text-zinc-500">NO CERTIFICATIONS MATCH THE CORRESPONDING FILTER</p>
          </div>
        )}
      </div>

      {/* Verification Modal / Drawer */}
      {activeCert && (
        <div data-lenis-prevent className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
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
                  <p className="text-[11px] text-[#22C55E]">CERTIFICATE VALIDATED // INTEL_MATCH OK</p>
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
                {activeCert.enrolmentCode && (
                  <div className="flex justify-between gap-4">
                    <span className="text-zinc-500 shrink-0 uppercase font-bold text-zinc-500">Enrolment Code:</span>
                    <span className="text-[#22C55E] font-extrabold text-right font-mono break-all">{activeCert.enrolmentCode}</span>
                  </div>
                )}
                {activeCert.userCode && (
                  <div className="flex justify-between gap-4">
                    <span className="text-zinc-500 shrink-0 uppercase font-bold text-zinc-500">User Code:</span>
                    <span className="text-[#F97316] font-extrabold text-right font-mono break-all">{activeCert.userCode}</span>
                  </div>
                )}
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
                  className="flex-1 bg-[#F97316] hover:bg-[#ff8a3d] text-black font-extrabold py-3 rounded text-center transition-all uppercase flex items-center justify-center gap-1.5 shadow-[0_0_15px_rgba(249,115,22,0.15)] animate-glow"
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

      {/* Signature */}
      <div className="text-center py-6 border-t border-zinc-900 text-zinc-600 font-mono text-[9px]">
        AYUSH_DAS // BLOCKCHAIN LEDGER SYNCHRONIZED COMPLIANT // SECURE_SHA256_OK
      </div>
    </div>
  );
}
