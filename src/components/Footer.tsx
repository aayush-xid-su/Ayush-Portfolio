import React from "react";
import { Plus, Github, Linkedin, Mail, Instagram, Shield, Cpu, Terminal, MapPin, GitFork } from "lucide-react";
import { VideoText } from "./VideoText";
import CurvedLoop from "./CurvedLoop";

export default function Footer() {
  return (
    <footer className="mt-32 bg-[#050505] border-t border-zinc-900/65 font-sans text-xs text-zinc-500">
      <div className="max-w-[1440px] mx-auto py-16 px-6 lg:px-12 grid grid-cols-1 md:grid-cols-12 gap-y-12 gap-x-8 md:gap-x-16">
        
        {/* Brand visual section (Left side) */}
        <div className="md:col-span-5 space-y-6">
          <div className="relative w-full overflow-hidden">
            <VideoText src="https://cdn.magicui.design/ocean-small.webm">
              AYUSH DAS
            </VideoText>
          </div>
          
          <div className="space-y-3">
            <p className="text-zinc-500 text-[13px] md:text-sm font-light leading-relaxed max-w-sm pt-2">
              Cybersecurity researcher, penetration tester, and ethical developer. Building highly secure software platforms and auditing dynamic threat metrics.
            </p>
          </div>

          {/* Social connections (Matches bottom-left of requested design) */}
          <div className="flex items-center gap-4.5 pt-4">
            <a 
              href="https://github.com/aayush-xid-su" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-zinc-500 hover:text-white hover:scale-105 transition-all duration-200"
              title="GitHub"
            >
              <Github className="w-4.5 h-4.5" />
            </a>
            <a 
              href="https://www.linkedin.com/in/ayushdas-11am" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-zinc-500 hover:text-white hover:scale-105 transition-all duration-200"
              title="LinkedIn"
            >
              <Linkedin className="w-4.5 h-4.5" />
            </a>
            <a 
              href="mailto:aayushxidsu.11am@gmail.com" 
              className="text-zinc-500 hover:text-white hover:scale-105 transition-all duration-200"
              title="Secure Mail"
            >
              <Mail className="w-4.5 h-4.5" />
            </a>
            <a 
              href="https://www.instagram.com/aayush_xid_su" 
              target="_blank"
              rel="noopener noreferrer" 
              className="text-zinc-500 hover:text-white hover:scale-105 transition-all duration-200"
              title="Instagram"
            >
              <Instagram className="w-4.5 h-4.5" />
            </a>
          </div>
        </div>

        {/* Dynamic directory navigation blocks (Right side columns) */}
        <div className="md:col-span-7 grid grid-cols-2 gap-y-12 gap-x-8 md:gap-x-16">
          
          {/* Column 1: Directory routes */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-white tracking-widest uppercase mono">Product</h3>
            <ul className="space-y-2.5">
              <li>
                <a href="#hero" className="text-zinc-400 hover:text-[#F97316] transition-colors leading-relaxed font-light text-[13px] block">
                  Home
                </a>
              </li>
              <li>
                <a href="#projects" className="text-zinc-400 hover:text-[#F97316] transition-colors leading-relaxed font-light text-[13px] block">
                  Projects
                </a>
              </li>
              <li>
                <a href="#contact" className="text-zinc-400 hover:text-[#F97316] transition-colors leading-relaxed font-light text-[13px] block">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2: Educational Credentials */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-white tracking-widest uppercase mono">CMS</h3>
            <ul className="space-y-2.5">
              <li>
                <a href="#blog" className="text-zinc-400 hover:text-[#F97316] transition-colors leading-relaxed font-light text-[13px] block">
                  Blog
                </a>
              </li>
              <li>
                <a href="#about" className="text-zinc-400 hover:text-[#F97316] transition-colors leading-relaxed font-light text-[13px] block">
                  CTF (comming soon)
                </a>
              </li>
              <li>
                <a href="#about" className="text-zinc-400 hover:text-[#F97316] transition-colors leading-relaxed font-light text-[13px] block">
                  Gallery (comming soon)
                </a>
              </li>
            </ul>
          </div>

        </div>

      </div>

      <div className="border-t border-zinc-900/40 mt-12 pt-8 flex flex-col gap-10 overflow-hidden">
        {/* With custom props (the requested middle line) */}
        <CurvedLoop 
          marqueeText="Coding Is Either Plagiarism Or Revolution  ❤️"
          speed={1}
          curveAmount={0}
          direction="left"
          interactive
          fontSize="text-[38px] sm:text-2xl md:text-3xl"
          height="h-[85px] sm:h-[90px]"
          className="fill-[#F97316] font-mono font-bold tracking-widest uppercase opacity-90 glow-text-orange"
        />

        {/* Final closing thank you banner */}
        <div className="flex flex-col items-center justify-center gap-3 text-center pt-32 pb-32 sm:pt-48 sm:pb-48 md:pt-100 md:pb-100">
          <p className="font-mono text-base sm:text-lg font-bold text-zinc-100 tracking-wider">
            Thank you :) (LAAL DIL)
          </p>
          <div className="flex items-center gap-1.5 font-mono text-xs text-zinc-500 tracking-wide mt-1">
            <MapPin className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
            <span>Odisha, India</span>
          </div>
          <a 
            href="https://github.com/aayush-xid-su" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 font-mono text-xs text-zinc-500 hover:text-[#F97316] tracking-wide transition-colors duration-200 mt-0.5"
          >
            <GitFork className="w-3.5 h-3.5 text-zinc-500 hover:text-[#F97316] shrink-0" />
            <span>Source Code</span>
          </a>
        </div>
      </div>

    </footer>
  );
}
