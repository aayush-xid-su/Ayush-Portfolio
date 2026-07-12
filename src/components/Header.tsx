import { Terminal, Shield, Moon, Cpu, Menu, X } from "lucide-react";
import { useState } from "react";

interface HeaderProps {
  systemTime: string;
  onHomeClick?: () => void;
}

export default function Header({ systemTime, onHomeClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { name: "/about", href: "#about" },
    { name: "/projects", href: "#projects" },
    { name: "/skills", href: "#skills" },
    { name: "/certificates", href: "#certifications" },
    { name: "/blog", href: "#blog" },
    { name: "/contact", href: "#contact" },
  ];

  return (
    <nav className="sticky top-0 z-40 bg-[#0A0A0A]/80 backdrop-blur-md border-b border-zinc-800 relative">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 h-16 flex items-center justify-between">
        <a href="#about" onClick={onHomeClick} className="mono font-bold text-base sm:text-lg md:text-xl tracking-tighter flex items-center gap-2 group shrink-0">
          <span className="text-[#F97316] group-hover:text-[#ff8a3d] transition-colors">root@ayush:</span>
          <span className="animate-pulse text-[#22C55E]">_</span>
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex gap-6 xl:gap-8 mono text-xs uppercase tracking-widest font-semibold">
          {navItems.map((item) => (
            <a key={item.name} onClick={onHomeClick} className="text-zinc-400 hover:text-[#F97316] transition-colors" href={item.href}>
              {item.name}
            </a>
          ))}
        </div>

        {/* Medium Tablet Navigation Links */}
        <div className="hidden md:flex lg:hidden gap-4 mono text-[11px] uppercase tracking-wider font-semibold">
          {navItems.map((item) => (
            <a key={item.name} onClick={onHomeClick} className="text-zinc-400 hover:text-[#F97316] transition-colors" href={item.href}>
              {item.name}
            </a>
          ))}
        </div>

        {/* Right side system status & mobile menu toggle */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          <div className="hidden sm:flex items-center gap-2 border border-zinc-800 px-2.5 sm:px-3 py-1.5 rounded bg-zinc-900/50">
            <Cpu className="w-3.5 h-3.5 text-[#22C55E] animate-pulse" />
            <span className="mono text-[10px] text-zinc-400 font-medium">v2.0</span>
          </div>
          
          <div className="hidden sm:block mono text-xs text-zinc-500 border-l border-zinc-800 pl-3 sm:pl-4">
            {systemTime}
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-zinc-400 hover:text-[#F97316] border border-zinc-800 rounded bg-zinc-900/50 transition-colors"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-zinc-800 bg-[#0A0A0A]/95 backdrop-blur-xl px-6 py-4 space-y-3 mono text-sm uppercase tracking-wider font-semibold animate-fade-in shadow-2xl">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => {
                if (onHomeClick) onHomeClick();
                setMobileMenuOpen(false);
              }}
              className="block text-zinc-300 hover:text-[#F97316] py-1.5 transition-colors"
            >
              {item.name}
            </a>
          ))}
          <div className="pt-2 border-t border-zinc-800/80 flex items-center justify-between text-xs text-zinc-500 font-mono">
            <span>{systemTime}</span>
            <span className="text-[#22C55E]">● ONLINE</span>
          </div>
        </div>
      )}
    </nav>
  );
}
