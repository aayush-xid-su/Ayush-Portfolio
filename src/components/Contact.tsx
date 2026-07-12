import React, { useState, useEffect, useRef } from "react";
import { Terminal, Send, CheckCircle, RefreshCw, AlertTriangle, Globe, Cpu, ShieldAlert, Monitor, Eye, Activity } from "lucide-react";
import { ScrambleText } from "./ScrambleText";

interface StatusLog {
  text: string;
  type: 'info' | 'success' | 'warn';
  timestamp: string;
}

interface UserTelemetry {
  ipv4: string;
  ipv6: string;
  userAgent: string;
  device: string;
  os: string;
  browser: string;
  location: string;
  isp: string;
  timestamp: string;
}

const getOS = (ua: string) => {
  if (ua.indexOf("Win") !== -1) return "Windows OS Platform";
  if (ua.indexOf("Mac") !== -1) return "macOS Intel/Silicon Kernel";
  if (ua.indexOf("X11") !== -1) return "UNIX Server Node";
  if (ua.indexOf("Linux") !== -1) return "GNU/Linux Workstation";
  if (/Android/i.test(ua)) return "Android Handheld Unit";
  if (/iPhone|iPad|iPod/i.test(ua)) return "Apple iOS Device";
  return "Security Sandbox Native OS";
};

const getDevice = (ua: string) => {
  if (/mobi/i.test(ua)) return "Mobile Device Terminal";
  if (/ipad/i.test(ua)) return "Tablet Computing Unit";
  return "Standard Desktop Matrix";
};

const getBrowser = (ua: string) => {
  if (ua.indexOf("Chrome") !== -1 && ua.indexOf("Edge") === -1) return "Chrome Web Core";
  if (ua.indexOf("Safari") !== -1 && ua.indexOf("Chrome") === -1) return "Safari Core Render";
  if (ua.indexOf("Firefox") !== -1) return "Mozilla Firefox Core";
  if (ua.indexOf("Edge") !== -1) return "Microsoft Edge Node";
  return "Isolated HTTP Shell";
};

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitLogs, setSubmitLogs] = useState<StatusLog[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [sessionId, setSessionId] = useState("");
  const [heartbeatActive, setHeartbeatActive] = useState(true);

  // User details telemetry state
  const [telemetry, setTelemetry] = useState<UserTelemetry>({
    ipv4: "FETCHING REMOTE IPv4...",
    ipv6: "FETCHING REMOTE IPv6...",
    userAgent: typeof window !== "undefined" ? window.navigator.userAgent : "CLI Payload Loader",
    device: typeof window !== "undefined" ? getDevice(window.navigator.userAgent) : "System Server",
    os: typeof window !== "undefined" ? getOS(window.navigator.userAgent) : "Linux Mainframe",
    browser: typeof window !== "undefined" ? getBrowser(window.navigator.userAgent) : "Raw Fetch",
    location: "LOCATING GEOLOCATION ROUTE...",
    isp: "IDENTIFYING ASN...",
    timestamp: new Date().toISOString()
  });

  const logsEndRef = useRef<HTMLDivElement>(null);

  // Generate a mock unique terminal session key and fetch telemetry details
  useEffect(() => {
    const chars = "0123456789ABCDEF";
    let token = "SESSION_";
    for (let i = 0; i < 8; i++) {
      token += chars[Math.floor(Math.random() * 16)];
    }
    setSessionId(token);

    // Fetch IPv4
    fetch("https://api.ipify.org?format=json")
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((data) => {
        if (data.ip) {
          setTelemetry((prev) => ({
            ...prev,
            ipv4: data.ip
          }));
        }
      })
      .catch(() => {
        setTelemetry((prev) => ({
          ...prev,
          ipv4: "127.0.0.1 (INTRA_NET)"
        }));
      });

    // Fetch IPv6
    fetch("https://api6.ipify.org?format=json")
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((data) => {
        if (data.ip) {
          setTelemetry((prev) => ({
            ...prev,
            ipv6: data.ip
          }));
        }
      })
      .catch(() => {
        setTelemetry((prev) => ({
          ...prev,
          ipv6: "NOT DETECTED (IPv4 ONLY)"
        }));
      });

    // Fetch location and ISP
    fetch("https://ipapi.co/json/")
      .then((res) => {
        if (!res.ok) throw new Error("Primary API limited");
        return res.json();
      })
      .then((data) => {
        setTelemetry((prev) => {
          const update: Partial<UserTelemetry> = {
            location: `${data.city ? data.city + ", " : ""}${data.region ? data.region + ", " : ""}${data.country_name || "Global Node"}`,
            isp: data.org || "Subnet Network Gateway"
          };
          if (data.ip) {
            if (data.ip.includes(":")) {
              update.ipv6 = data.ip;
            } else {
              update.ipv4 = data.ip;
            }
          }
          return {
            ...prev,
            ...update
          };
        });
      })
      .catch(() => {
        setTelemetry((prev) => ({
          ...prev,
          location: "Secured WAN Gateway Area",
          isp: "Gateway Provider Unknown"
        }));
      });

    // Flickering heartbeat status animation simulator
    const interval = setInterval(() => {
      setHeartbeatActive((prev) => !prev);
    }, 1200);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (logsEndRef.current) {
      logsEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [submitLogs]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name || !email || !message) {
      alert("Please fill in all standard connection buffers.");
      return;
    }

    const text = `*New Contact Inquiry*\n\n*Name:* ${name}\n*Email:* ${email}\n*Message:* ${message}`;
    const whatsappUrl = `https://wa.me/917894038559?text=${encodeURIComponent(text)}`;
    
    window.open(whatsappUrl, '_blank');

    setIsSubmitting(true);
    setSubmitLogs([]);
    
    const timestamp = () => new Date().toLocaleTimeString();

    const addLog = (text: string, type: 'info' | 'success' | 'warn', delay: number) => {
      return new Promise<void>((resolve) => {
        setTimeout(() => {
          setSubmitLogs((prev) => [...prev, { text, type, timestamp: timestamp() }]);
          resolve();
        }, delay);
      });
    };

    await addLog("Initialising secure TCP connection to WhatsApp API Gateway...", "info", 300);
    await addLog("Resolving dynamic hostname route: wa.me/+917894038559...", "info", 400);
    await addLog("AES-256 Symmetric encryption cipher negotiation: SUCCESS", "success", 400);
    await addLog(`Packaging client diagnostic block: { name: '${name}', email: '${email}' }`, "info", 400);
    await addLog(`Streaming message buffer payload (${message.length} bytes)...`, "info", 400);
    await addLog("Dispatching payload to WhatsApp tunnel...", "success", 400);
    await addLog("Redirecting to WhatsApp chat interface (+91 7894038559)...", "success", 400);

    setIsSubmitting(false);
    setSubmitted(true);
  }

  function handleReset() {
    setName("");
    setEmail("");
    setMessage("");
    setSubmitted(false);
    setSubmitLogs([]);
  }

  return (
    <section id="contact" className="pt-20 border-t border-zinc-900 select-none pb-12">
      <div className="max-w-[1440px] mx-auto space-y-12 px-4 lg:px-12">
        
        {/* Futuristic Cyber Header */}
        <div className="space-y-4 text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 border border-[#F97316]/30 text-[#F97316] bg-[#F97316]/5 rounded-sm mono text-[10px] tracking-widest uppercase">
            <span className="w-1.5 h-1.5 bg-[#F97316] rounded-full animate-pulse"></span>
            DEFENSE_GRID: SECURE_COMMUNICATION
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold mono uppercase text-white tracking-tight">
            <ScrambleText text="HIRE ME FOR YOUR NEXT PROJECT" />
          </h2>
          <p className="text-zinc-500 font-light max-w-xl mx-auto text-sm md:text-base">
            Establishing standard AES-encrypted tunnel to Ayush's defensive central command.
          </p>
        </div>

        {/* Multi-column Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-start max-w-6xl mx-auto w-full">
          
          {/* LEFT SIDE: Terminal Input Form */}
          <div className="lg:col-span-7 bg-[#0B0B0C] border-2 border-zinc-900 rounded relative overflow-hidden p-4 sm:p-6 md:p-8 shadow-2xl">
            {/* Retro Sci-fi terminal scan lines */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[size:100%_4px] opacity-10 pointer-events-none"></div>

            {/* Glowing Corner decorative brackets */}
            <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#F97316] pointer-events-none"></div>
            <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#F97316] pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-[#F97316] pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#F97316] pointer-events-none"></div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 sm:pb-4 mb-4 sm:mb-6 border-b border-zinc-900 gap-2">
              <div className="flex items-center gap-2">
                <Terminal className="w-3.5 h-3.5 text-[#F97316] shrink-0" />
                <span className="mono text-[10px] sm:text-[11px] text-zinc-400 font-bold uppercase tracking-wider truncate">COM_INIT://COMMANDER_SHELL.EXE</span>
              </div>
              <div className="flex items-center gap-1 font-mono text-[8px] sm:text-[9px] text-zinc-500 self-end sm:self-auto shrink-0">
                <span>ID: {sessionId}</span>
              </div>
            </div>

            {!isSubmitting && !submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                
                {/* Form fields with command prompt aesthetic */}
                <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
                  <div className="space-y-1.5 sm:space-y-2">
                    <label className="mono text-[9px] sm:text-[10px] text-[#F97316] uppercase tracking-widest font-extrabold flex items-center justify-between">
                      <span>NAME</span>
                      <span className="text-zinc-600">[STR]</span>
                    </label>
                    <div className="relative flex items-center">
                      <span className="absolute left-3 sm:left-3.5 mono text-[11px] sm:text-xs text-zinc-600 select-none">guest~:</span>
                      <input 
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-zinc-950/80 border border-zinc-900 hover:border-zinc-800 text-zinc-200 focus:border-[#F97316] focus:text-white outline-none transition-all duration-300 pl-16 sm:pl-[4.5rem] pr-3 sm:pr-4 py-2.5 sm:py-3 text-xs sm:text-sm rounded-sm font-mono focus:ring-0 shadow-inner"
                        placeholder="john_doe"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-1.5 sm:space-y-2">
                    <label className="mono text-[9px] sm:text-[10px] text-[#F97316] uppercase tracking-widest font-extrabold flex items-center justify-between">
                      <span>EMAIL</span>
                      <span className="text-zinc-600">[MAIL]</span>
                    </label>
                    <div className="relative flex items-center">
                      <span className="absolute left-3 sm:left-3.5 mono text-[11px] sm:text-xs text-zinc-600 select-none">inet~:</span>
                      <input 
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-zinc-950/80 border border-zinc-900 hover:border-zinc-800 text-zinc-200 focus:border-[#F97316] focus:text-white outline-none transition-all duration-300 pl-16 sm:pl-[4.5rem] pr-3 sm:pr-4 py-2.5 sm:py-3 text-xs sm:text-sm rounded-sm font-mono focus:ring-0 shadow-inner"
                        placeholder="doe@domain.com"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5 sm:space-y-2">
                  <label className="mono text-[9px] sm:text-[10px] text-[#F97316] uppercase tracking-widest font-extrabold flex items-center justify-between">
                    <span>MESSAGE</span>
                    <span className="text-zinc-600">[DATA_CHUNK]</span>
                  </label>
                  <div className="relative flex items-center">
                    <span className="absolute left-3 sm:left-3.5 top-3 sm:top-3.5 mono text-[11px] sm:text-xs text-zinc-600 select-none">text~:</span>
                    <textarea 
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full bg-zinc-950/80 border border-zinc-900 hover:border-zinc-800 text-zinc-200 focus:border-[#F97316] focus:text-white outline-none transition-all duration-300 pl-16 sm:pl-[4.5rem] pr-3 sm:pr-4 py-2.5 sm:py-3.5 text-xs sm:text-sm rounded-sm font-mono focus:ring-0 resize-none shadow-inner"
                      placeholder="Write Your message Here"
                    />
                  </div>
                </div>

                {/* Cyber Button initialized */}
                <button 
                  type="submit"
                  className="w-full relative group cursor-pointer bg-zinc-950 border border-[#F97316] hover:bg-[#F97316] hover:text-black text-[#F97316] font-extrabold mono py-3 sm:py-4 transition-all duration-300 rounded-sm uppercase text-[10px] sm:text-xs tracking-wider shadow-[0_0_12px_rgba(249,115,22,0.05)] hover:shadow-[0_0_20px_rgba(249,115,22,0.25)] flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>INITIALIZE TUNNEL CONNECTION (EXEC)</span>
                </button>
              </form>
            ) : (
              /* Submitting and logs terminal interface feedback */
              <div className="space-y-5">
                <div className="flex items-center justify-between pb-3 border-b border-zinc-900">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-[#F97316]" />
                    <span className="mono text-[11px] text-zinc-400 font-bold">outbound_handshake_session.log</span>
                  </div>
                  {isSubmitting && (
                    <span className="flex items-center gap-1.5 mono text-[10px] text-[#22C55E]">
                      <RefreshCw className="w-3 h-3 animate-spin text-[#22C55E]" />
                      TRANSMITTING
                    </span>
                  )}
                </div>

                {/* Logs area */}
                <div className="bg-zinc-950 p-4 rounded border border-zinc-900 max-h-[300px] overflow-y-auto space-y-2.5 font-mono text-[11px] leading-relaxed select-text shadow-inner">
                  {submitLogs.map((log, index) => (
                    <div key={index} className="flex items-start gap-3 text-left">
                      <span className="text-zinc-600 shrink-0">[{log.timestamp}]</span>
                      <span className={
                        log.type === 'success' 
                          ? 'text-[#22C55E]' 
                          : log.type === 'warn' 
                            ? 'text-[#F97316]' 
                            : 'text-zinc-400'
                      }>
                        {log.type === 'success' && '✔ '}
                        {log.type === 'warn' && '⚠ '}
                        {log.text}
                      </span>
                    </div>
                  ))}
                  <div ref={logsEndRef} />
                </div>

                {submitted && (
                  <div className="p-4 bg-[#22C55E]/5 border border-[#22C55E]/20 rounded flex flex-col sm:flex-row gap-4 items-center justify-between">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-[#22C55E] shrink-0" />
                      <div className="space-y-0.5 text-left">
                        <p className="text-xs font-bold text-white uppercase tracking-tight">TRANSMISSION OK</p>
                        <p className="text-[11px] text-zinc-400">Connection buffer secure. Ayush will respond shortly.</p>
                      </div>
                    </div>
                    <button 
                      onClick={handleReset}
                      className="w-full sm:w-auto text-xs font-bold mono bg-[#F97316]/5 hover:bg-[#F97316] text-[#F97316] hover:text-black h-9 px-4 border border-[#F97316]/30 hover:border-[#F97316] rounded-sm transition-all cursor-pointer"
                    >
                      RESET SESSION
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* RIGHT SIDE: Cybernetic Terminal Telemetry Box */}
          <div className="lg:col-span-5 bg-[#0B0B0C] border-2 border-zinc-900 rounded relative overflow-hidden p-4 sm:p-6 shadow-2xl flex flex-col justify-between min-h-[460px]">
            {/* Retro scan line & corner highlights */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[size:100%_4px] opacity-10 pointer-events-none"></div>
            <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-red-500/80 pointer-events-none"></div>
            <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-red-500/80 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-red-500/80 pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-red-500/80 pointer-events-none"></div>

            <div className="space-y-4 sm:space-y-6">
              {/* Box Header */}
              <div className="flex items-center justify-between pb-3 sm:pb-4 border-b border-zinc-900">
                <div className="flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-red-500 shrink-0" />
                  <span className="mono text-[10px] sm:text-[11px] font-bold text-red-400 uppercase tracking-widest">VISITOR_TELEMETRY://GRID.LOG</span>
                </div>
                <div className="flex items-center gap-2 pr-1">
                  <span className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full ${heartbeatActive ? "bg-red-500/80 shadow-[0_0_8px_rgba(239,68,68,0.8)]" : "bg-red-950"} transition-all duration-300`}></span>
                  <span className="font-mono text-[8px] sm:text-[9px] text-zinc-500 uppercase font-semibold">REC_PING</span>
                </div>
              </div>

              {/* Box Content - Cyber Diagnostics list */}
              <div className="space-y-3 sm:space-y-4 text-left">
                {/* Public IPv4 and IPv6 Address */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* IPv4 */}
                  <div className="bg-zinc-950 p-3 sm:p-3.5 border border-zinc-900 rounded shadow-inner relative group hover:border-[#F97316]/25 transition-all">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[10px] text-zinc-400 font-mono tracking-widest uppercase font-bold flex items-center gap-1.5">
                        <Globe className="w-3.5 h-3.5 text-[#F97316]" />
                        INGRESS IPv4
                      </span>
                      <span className="text-[8px] sm:text-[9px] text-[#F97316] font-mono select-none px-1.5 py-0.5 bg-[#F97316]/5 border border-[#F97316]/20 rounded-sm">IPv4</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[#F97316] font-mono text-[10px] sm:text-xs select-none">~:</span>
                      <p className="text-xs sm:text-sm font-bold font-mono text-zinc-100 select-text tracking-wide whitespace-pre-wrap break-all">
                        {telemetry.ipv4}
                      </p>
                    </div>
                  </div>
                  
                  {/* IPv6 */}
                  <div className="bg-zinc-950 p-3 sm:p-3.5 border border-zinc-900 rounded shadow-inner relative group hover:border-red-500/20 transition-all">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[10px] text-zinc-400 font-mono tracking-widest uppercase font-bold flex items-center gap-1.5">
                        <Globe className="w-3.5 h-3.5 text-red-500" />
                        INGRESS IPv6
                      </span>
                      <span className="text-[8px] sm:text-[9px] text-red-500 font-mono select-none px-1.5 py-0.5 bg-red-500/5 border border-red-500/20 rounded-sm">IPv6</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-red-500 font-mono text-[10px] sm:text-xs select-none">~:</span>
                      <p className="text-xs sm:text-sm font-bold font-mono text-zinc-100 select-text tracking-wide whitespace-pre-wrap break-all">
                        {telemetry.ipv6}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Geolocation Node */}
                <div className="bg-zinc-950 p-3 sm:p-3.5 border border-zinc-900 rounded shadow-inner relative group hover:border-red-500/20 transition-all">
                  <div className="flex items-center justify-between mb-1.5 border-b border-zinc-900/40 pb-1.5">
                    <span className="text-[10px] text-zinc-400 font-mono tracking-widest uppercase font-bold flex items-center gap-1.5">
                      <Activity className="w-3.5 h-3.5 text-red-500 animate-pulse" />
                      ESTIMATED LOCATION
                    </span>
                    <span className="text-[8px] sm:text-[9px] text-blue-400 font-mono select-none px-1.5 py-0.5 bg-blue-500/5 border border-blue-500/20 rounded-sm font-bold">NODE_INFO</span>
                  </div>
                  <div className="flex items-center gap-1.5 mt-1">
                    <span className="text-[#F97316] font-mono text-[10px] sm:text-xs select-none">~:</span>
                    <p className="text-xs sm:text-sm font-mono text-zinc-100 tracking-wide font-bold">
                      {telemetry.location}
                    </p>
                  </div>
                  <p className="text-[9px] sm:text-[10px] text-zinc-500 font-mono mt-1.5 italic truncate pl-4">
                    ISP: {telemetry.isp}
                  </p>
                </div>

                {/* Hardware Spec: Device & OS */}
                <div className="bg-zinc-950 p-3 sm:p-3.5 border border-zinc-900 rounded shadow-inner relative group hover:border-red-500/20 transition-all">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                    <div className="flex-1 space-y-1">
                      <span className="text-[10px] text-zinc-400 font-mono tracking-widest uppercase font-bold flex items-center gap-1.5">
                        <Monitor className="w-3.5 h-3.5 text-[#F97316]" />
                        DEVICE ARCHITECTURE
                      </span>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[#F97316] font-mono text-[10px] sm:text-xs select-none">~:</span>
                        <p className="text-xs font-mono font-bold text-zinc-100">{telemetry.device}</p>
                      </div>
                    </div>
                    <div className="flex-1 space-y-1 border-t sm:border-t-0 sm:border-l border-zinc-900/60 pt-3 sm:pt-0 sm:pl-4">
                      <span className="text-[10px] text-zinc-400 font-mono tracking-widest uppercase font-bold flex items-center gap-1.5">
                        <Cpu className="w-3.5 h-3.5 text-red-500" />
                        CLIENT PROCESSOR_OS
                      </span>
                      <div className="flex items-center gap-1.5">
                        <span className="text-red-500 font-mono text-[10px] sm:text-xs select-none">~:</span>
                        <p className="text-xs font-mono font-bold text-zinc-100">{telemetry.os}</p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-zinc-900/40">
                    <span className="text-[10px] text-zinc-400 font-mono tracking-widest uppercase font-bold flex items-center gap-1.5 mb-1">
                      <Eye className="w-3.5 h-3.5 text-blue-400" />
                      BROWSER SHELL ENGINE
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span className="text-blue-400 font-mono text-[10px] sm:text-xs select-none">~:</span>
                      <p className="text-[11px] sm:text-xs font-mono text-zinc-100 font-semibold">{telemetry.browser}</p>
                    </div>
                  </div>
                </div>

                {/* User-Agent String */}
                <div className="bg-zinc-950 p-3 sm:p-3.5 border border-zinc-900 rounded shadow-inner relative group hover:border-red-500/20 transition-all">
                  <span className="text-[10px] text-zinc-400 font-mono tracking-widest uppercase font-bold flex items-center gap-1.5 mb-1.5">
                    <Terminal className="w-3.5 h-3.5 text-zinc-400" />
                    USER-AGENT ENCODING STRING
                  </span>
                  <div className="p-2 border border-zinc-900 bg-zinc-950 text-[9px] sm:text-[10px] font-mono text-zinc-400 break-all leading-relaxed whitespace-normal rounded-sm max-h-[84px] overflow-y-auto select-all">
                    {telemetry.userAgent}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Alert Notice requested: "Your Ip is being monitored while accessing the website" */}
            <div className="mt-8 pt-4 border-t border-red-950/40 bg-gradient-to-r from-red-950/10 via-red-950/5 to-transparent p-3.5 rounded border border-red-900/25 flex items-start gap-3">
              <AlertTriangle className="w-4 h-4 text-red-500 animate-pulse shrink-0 mt-0.5" />
              <div className="space-y-1 text-left">
                <span className="mono text-[10px] sm:text-[11px] font-extrabold text-red-500 tracking-wider uppercase block leading-tight">
                  MONITORING NOTICE // IP RECORDED
                </span>
                <span className="mono text-[10px] font-medium text-zinc-400 tracking-wide block leading-normal leading-relaxed">
                  Your IP is being monitored while accessing the website. Security system logged this connection.
                </span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
