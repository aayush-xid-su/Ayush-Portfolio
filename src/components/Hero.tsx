import { useEffect, useState } from "react";
import { Send, Download, MapPin, Phone, Github, Linkedin, Terminal, RefreshCw, SquareTerminal, Mail } from "lucide-react";

export default function Hero() {
  const [typedText, setTypedText] = useState("");
  
  useEffect(() => {
    let isMounted = true;
    const targetText = "Ayush Das.";
    let currentIndex = 0;
    let deleting = false;
    let timerId: any = null;

    const runTyping = () => {
      if (!isMounted) return;

      if (!deleting) {
        if (currentIndex <= targetText.length) {
          setTypedText(targetText.substring(0, currentIndex));
          currentIndex++;
          timerId = setTimeout(runTyping, 150);
        } else {
          deleting = true;
          // Pause when word is fully typed
          timerId = setTimeout(runTyping, 2000);
        }
      } else {
        if (currentIndex > 0) {
          currentIndex--;
          setTypedText(targetText.substring(0, currentIndex));
          timerId = setTimeout(runTyping, 80);
        } else {
          deleting = false;
          // Pause when word is fully deleted
          timerId = setTimeout(runTyping, 500);
        }
      }
    };

    runTyping();

    return () => {
      isMounted = false;
      if (timerId) clearTimeout(timerId);
    };
  }, []);

  return (
    <section id="about" className="relative pt-6 md:pt-12">
      <div id="hero" className="absolute top-0" />
      <div className="grid lg:grid-cols-12 gap-12 items-center">
        {/* Left main text content */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-block px-3 py-1 bg-[#F97316]/10 border border-[#F97316]/30 text-[#F97316] text-xs font-bold tracking-widest mono rounded">
            SYSTEM ACCESS GRANTED
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-white glow-text-orange min-h-[1.2rem] flex items-center">
            {typedText}
            <span className="cursor-blink"></span>
          </h1>
          
          <p className="text-lg md:text-xl text-zinc-400 font-light leading-relaxed">
           I m a Cybersecurity Enthusiast who always does <span className="text-[#F97316] font-medium glow-text-orange">Nerdshit</span> and a boy who knows how to play with <span className="text-[#F97316] font-medium glow-text-orange">codes.</span>
          </p>
          
          <div className="flex flex-wrap gap-4 pt-4">
            <a 
              href="https://portfoliolinux.vercel.app/"
              target="_blank"
              rel="noopener noreferrer" 
              className="group flex items-center gap-2.5 px-6 py-3.5 bg-[#F97316] hover:bg-[#ff832b] text-black font-extrabold mono text-sm relative overflow-hidden transition-all duration-300 rounded shadow-[0_4px_20px_rgba(249,115,22,0.3)] hover:-translate-y-0.5"
            >
              <SquareTerminal className="w-4 h-4 text-black group-hover:translate-x-1 transition-transform" />
              Terminal
            </a>
            
            <a 
              href="/resume.pdf" 
              download="Ayush_Das_Resume.pdf"
              className="flex items-center gap-2 px-6 py-3.5 border border-zinc-800 hover:border-[#F97316] text-zinc-300 hover:text-white font-extrabold mono text-sm bg-zinc-950/40 hover:bg-[#F97316]/5 transition-all duration-300 rounded hover:-translate-y-0.5"
            >
              <Download className="w-4 h-4 text-[#F97316]" />
              DOWNLOAD CV
            </a>
          </div>
          
          {/* Metadata attributes grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-8 mono text-xs text-zinc-500">
            <div className="flex items-center gap-3 bg-zinc-950/20 p-3 rounded border border-zinc-900/60 hover:border-zinc-800 transition-colors">
              <MapPin className="w-4 h-4 text-[#F97316] shrink-0" />
              <span>Odisha, India</span>
            </div>
            
            <div className="flex items-center gap-3 bg-zinc-950/20 p-3 rounded border border-zinc-900/60 hover:border-zinc-800 transition-colors">
              <Mail className="w-4 h-4 text-[#F97316] shrink-0" />
              <span>aayushxidsu.11am@gmail.com</span>
            </div>
            
            <a 
              href="https://github.com/aayush-xid-su"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-zinc-950/20 p-3 rounded border border-zinc-900/60 hover:border-[#F97316]/50 hover:bg-[#F97316]/5 transition-colors"
            >
              <Github className="w-4 h-4 text-[#F97316] shrink-0" />
              <span className="hover:text-white transition-colors">aayush-xid-su (GitHub)</span>
            </a>
            
            <a 
              href="https://www.linkedin.com/in/ayushdas-11am"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-zinc-950/20 p-3 rounded border border-zinc-900/60 hover:border-[#F97316]/50 hover:bg-[#F97316]/5 transition-colors"
            >
              <Linkedin className="w-4 h-4 text-[#F97316] shrink-0" />
              <span className="hover:text-white transition-colors">Ayush Das (LinkedIn)</span>
            </a>
          </div>
        </div>

        {/* Right terminal mockup card */}
        <div className="lg:col-span-5 relative group">
          <div className="absolute -inset-1.5 bg-gradient-to-r from-[#F97316] to-[#ff842d] rounded-lg blur opacity-20 group-hover:opacity-30 transition duration-1000"></div>
          
          <div className="relative bg-[#131313] p-6 rounded-lg border border-zinc-800/80 hover:border-[#F97316]/40 transition-colors duration-300 mono text-sm leading-relaxed overflow-hidden shadow-2xl">
            {/* Terminal Top bar controls */}
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-zinc-900">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/60"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/60"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/60"></div>
                <span className="ml-2 text-[11px] text-zinc-500 font-bold tracking-tight">profile.sh</span>
              </div>
              <Terminal className="w-3.5 h-3.5 text-zinc-600" />
            </div>
            
            {/* Terminal Body */}
            <div>
              <div className="flex items-center gap-2 text-[#22C55E]">
                <span className="text-zinc-500 font-bold">$</span>
                <span>cat intro.txt</span>
              </div>
              
              <div className="text-zinc-300 mt-2.5 mb-5 pl-2 border-l border-zinc-800">
                &quot;My journey in tech began with a deep curiosity for bug hunting, ethical hacking, and OSINT investigations. I thrive on challenges and am constantly seeking opportunities to learn and grow in the ever-evolving field of cybersecurity.&quot;
              </div>
              
              <div className="flex items-center gap-2 text-[#22C55E]">
                <span className="text-zinc-500 font-bold">$</span>
                <span>status --current</span>
              </div>
              
              <div className="text-[#F97316] glow-text-orange mt-2.5 pl-2 flex items-center gap-2.5">
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>Learning: Penetration Testing</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
