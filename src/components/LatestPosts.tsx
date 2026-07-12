import { useState } from "react";
import { ArrowRight, Calendar, Clock, X, Search, ChevronRight, Terminal, Cpu, ShieldCheck, Copy, Check } from "lucide-react";
import { BlogPost } from "../types";
import { ScrambleText } from "./ScrambleText";
import { posts as allPosts } from "../data/posts";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

function CodeBlock({ children, language }: { children: string; language: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(children);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  return (
    <div className="my-5 border border-zinc-900 rounded bg-zinc-950 overflow-hidden relative shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
      <div className="flex items-center justify-between bg-[#0e0e0f] px-4 py-2 border-b border-zinc-900 select-none">
        <span className="mono text-[10px] text-zinc-500 font-bold tracking-tight">
          SOURCE_PLAYBOOK_CONSOLE ({language.toUpperCase()})
        </span>
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 text-[9px] text-zinc-500 hover:text-white transition-colors bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded mono cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3 h-3 text-[#22C55E]" />
                <span className="text-[#22C55E]">COPIED</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3 text-zinc-500" />
                <span>COPY</span>
              </>
            )}
          </button>
          <span className="px-1.5 py-0.5 text-[8px] mono text-[#22C55E] bg-[#22C55E]/5 border border-[#22C55E]/15 rounded">
            ASCII_HEX
          </span>
        </div>
      </div>
      <pre 
        className="p-4 font-mono text-xs text-emerald-400 overflow-x-auto leading-loose whitespace-pre text-left"
        style={{ WebkitOverflowScrolling: "touch", overscrollBehaviorX: "contain" }}
      >
        <code>{children}</code>
      </pre>
    </div>
  );
}

export default function LatestPosts() {
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  const posts = allPosts.slice(0, 3);

  return (
    <section id="blog" className="space-y-12">
      {/* Title indicator row */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <h2 className="text-2xl md:text-3xl font-extrabold mono tracking-tighter uppercase text-white">
            <ScrambleText text="Latest Posts" />
          </h2>
          <p className="text-zinc-500">Security research, walkthroughs, and industry insights.</p>
        </div>
        <div className="h-px bg-zinc-800 flex-grow mx-8 hidden md:block"></div>
      </div>

      {/* Row list stack */}
      <div className="grid gap-3 sm:gap-4">
        {posts.map((post) => (
          <button
            key={post.id}
            onClick={() => setActivePost(post)}
            className="group text-left relative bg-[#131313] border border-zinc-900 hover:border-[#F97316]/50 p-3.5 sm:p-6 hover:bg-[#F97316]/5 transition-all duration-300 rounded flex flex-col md:flex-row md:items-center justify-between gap-2.5 sm:gap-4 cursor-pointer w-full"
          >
            <div className="space-y-1 sm:space-y-2">
              <span className="mono text-[9px] sm:text-[10px] text-[#F97316] font-bold tracking-wider block">
                {post.publishedDate}
              </span>
              <h3 className="text-sm sm:text-lg md:text-xl font-bold text-white group-hover:text-[#F97316] transition-colors tracking-tight leading-tight">
                {post.title}
              </h3>
              <p className="text-zinc-400 text-[11px] sm:text-xs line-clamp-1 max-w-2xl font-light">
                {post.summary}
              </p>
            </div>
            
            <span className="flex items-center gap-1.5 sm:gap-2 text-[#F97316] mono text-[10px] sm:text-xs font-bold shrink-0 self-start md:self-auto pt-1 sm:pt-2 md:pt-0">
              READ POST 
              <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 group-hover:translate-x-1.5 transition-transform" />
            </span>
          </button>
        ))}
      </div>

      <div className="flex justify-center pt-6">
        <a 
          href="#all-posts"
          className="group flex items-center gap-3 px-8 py-4 border border-zinc-800 hover:border-[#F97316] text-[#F97316] hover:text-white font-extrabold mono text-xs uppercase bg-zinc-950/60 hover:bg-[#F97316]/5 transition-all duration-300 rounded shadow-[0_0_15px_rgba(249,115,22,0.05)] hover:-translate-y-1"
        >
          <span>View More Posts</span>
          <ArrowRight className="w-4 h-4 text-[#F97316] group-hover:translate-x-1.5 transition-transform duration-300" />
        </a>
      </div>

      {/* Pop-up sheet to read detail content */}
      {activePost && (
        <div data-lenis-prevent className="fixed inset-0 bg-black/95 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 z-50 overflow-y-auto animate-fade-in">
          <div data-lenis-prevent className="bg-[#0B0B0C] border-2 border-[#F97316]/50 rounded w-full max-w-5xl h-[92vh] sm:h-[88vh] max-h-[850px] flex flex-col shadow-[0_0_35px_rgba(249,115,22,0.15)] relative overflow-hidden">
            
            {/* Retro Sci-fi terminal scan lines */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[size:100%_4px] opacity-10 pointer-events-none"></div>

            {/* Glowing Corner decorative brackets */}
            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#F97316] pointer-events-none"></div>
            <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#F97316] pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#F97316] pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#F97316] pointer-events-none"></div>

            {/* Header toolbar */}
            <div className="flex items-center justify-between px-5 py-4 bg-zinc-950 border-b border-zinc-900 sticky top-0 z-10 shrink-0">
              <div className="flex items-center gap-3">
                {/* Simulated Linux terminal control buttons */}
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/70 border border-red-600/30"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70 border border-yellow-600/30"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70 border border-emerald-600/30"></span>
                </div>
                <span className="text-zinc-600">|</span>
                <div className="flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5 text-[#F97316]" />
                  <span className="mono text-xs text-[#22C55E] select-none tracking-tight">SECURE_READER://DEC_NODE_07.BIN</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="hidden sm:flex items-center gap-1.5 text-[9px] text-[#F97316] font-bold bg-[#F97316]/5 border border-[#F97316]/20 px-2 py-0.5 rounded mono select-none">
                  <Cpu className="w-3 h-3 text-[#F97316] animate-pulse" />
                  <span>DECRYPT_SAFE</span>
                </div>
                
                <button 
                  onClick={() => setActivePost(null)}
                  className="p-1 px-2.5 rounded text-zinc-500 hover:text-black hover:bg-[#F97316] border border-zinc-900 hover:border-[#F97316] transition-all mono text-[10px] font-extrabold uppercase flex items-center gap-1.5"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>CLOSE</span>
                </button>
              </div>
            </div>

            {/* Scrollable Reader Body with custom formatted output */}
            <div data-lenis-prevent className="flex-grow overflow-y-auto min-h-0 px-4 sm:px-6 md:px-10 py-6 sm:py-8 space-y-6 select-text relative z-10 scrollbar-thin scrollbar-thumb-zinc-950 pb-20 sm:pb-24">
              <div className="space-y-4 border-b border-zinc-900 pb-5">
                <div className="flex flex-wrap items-center gap-4 text-[10px] text-zinc-500 font-bold mono">
                  <span className="flex items-center gap-1.5 bg-zinc-950 px-2 py-1 rounded border border-zinc-900">
                    <Calendar className="w-3.5 h-3.5 text-[#F97316]" /> 
                    <span>PUBLISHED: {activePost.publishedDate}</span>
                  </span>
                  <span className="flex items-center gap-1.5 bg-zinc-950 px-2 py-1 rounded border border-zinc-900">
                    <Clock className="w-3.5 h-3.5 text-[#F97316]" /> 
                    <span>READ_TIME: {activePost.readTime || "5 min read"}</span>
                  </span>
                  <span className="flex items-center gap-1.5 bg-zinc-950 px-2 py-1 rounded border border-zinc-900 text-[#22C55E]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#22C55E]" /> 
                    <span>SHA256: VERIFIED</span>
                  </span>
                </div>
                
                <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight leading-snug mono uppercase text-left">
                  {activePost.title}
                </h1>
              </div>

              {/* MD Rendered simulated block */}
              <div className="text-zinc-300 text-sm md:text-base leading-relaxed font-light text-left pl-3 border-l-2 border-[#F97316]/30">
                <ReactMarkdown 
                  remarkPlugins={[remarkGfm]}
                  components={{
                    h1: ({ children }) => (
                      <h1 className="text-xl md:text-2xl font-bold text-white pt-6 pb-2 uppercase mono tracking-tight text-[#F97316] flex items-center gap-2">
                        <span className="text-[#a0480a]">&#123;/#&#124;</span>
                        {children}
                      </h1>
                    ),
                    h2: ({ children }) => (
                      <h2 className="text-lg md:text-xl font-bold text-white pt-5 pb-2 uppercase mono tracking-tight text-[#F97316] flex items-center gap-2">
                        <span className="text-[#a0480a]">&#123;//&#124;</span>
                        {children}
                      </h2>
                    ),
                    h3: ({ children }) => (
                      <h3 className="text-base md:text-lg font-bold text-white pt-4 pb-1 uppercase mono tracking-tight text-[#F97316] flex items-center gap-2">
                        <span className="text-[#a0480a]">&#123;///&#124;</span>
                        {children}
                      </h3>
                    ),
                    h4: ({ children }) => (
                      <h4 className="text-sm md:text-base font-bold text-zinc-300 pt-3 tracking-wide mono uppercase flex items-center gap-2">
                        <span className="text-zinc-700">&#62;&#62;&#62;</span>
                        {children}
                      </h4>
                    ),
                    p: ({ children }) => <p className="text-zinc-400 leading-relaxed font-light text-sm mb-4">{children}</p>,
                    strong: ({ children }) => <strong className="font-extrabold text-[#F97316] mono">{children}</strong>,
                    em: ({ children }) => <em className="italic text-zinc-200">{children}</em>,
                    ul: ({ children }) => <ul className="space-y-2 pl-2 mb-4 list-none">{children}</ul>,
                    ol: ({ children }) => <ol className="space-y-2 pl-2 mb-4 list-decimal marker:text-[#F97316] marker:font-bold">{children}</ol>,
                    li: ({ children }) => (
                      <li className="flex items-start gap-2.5 text-zinc-400 font-light text-sm">
                        <span className="text-[#F97316] mono font-bold shrink-0 text-xs mt-1">[&#187;]</span>
                        <span className="leading-relaxed">{children}</span>
                      </li>
                    ),
                    code: ({ className, children }) => {
                      const match = /language-(\w+)/.exec(className || "");
                      const inline = !match;
                      return inline ? (
                        <code className="bg-zinc-900 border border-zinc-800 text-[#F97316] px-1.5 py-0.5 rounded text-xs font-mono">{children}</code>
                      ) : (
                        <CodeBlock language={match[1]}>{String(children).replace(/\n$/, "")}</CodeBlock>
                      );
                    },
                    blockquote: ({ children }) => (
                      <blockquote className="border-l-4 border-[#F97316] pl-4 italic text-zinc-400 my-4 bg-zinc-950/40 py-2 pr-2 rounded-r">{children}</blockquote>
                    ),
                    table: ({ children }) => (
                      <div 
                        className="my-6 overflow-x-auto border border-zinc-900 rounded bg-zinc-950/40"
                        style={{ WebkitOverflowScrolling: "touch", overscrollBehaviorX: "contain" }}
                      >
                        <table className="w-full text-left border-collapse text-xs mono text-zinc-400">{children}</table>
                      </div>
                    ),
                    thead: ({ children }) => <thead className="bg-zinc-950 border-b border-zinc-900 text-[#F97316] font-bold">{children}</thead>,
                    tbody: ({ children }) => <tbody className="divide-y divide-zinc-900/60">{children}</tbody>,
                    tr: ({ children }) => <tr className="hover:bg-zinc-900/20 transition-colors">{children}</tr>,
                    th: ({ children }) => <th className="p-3 font-semibold">{children}</th>,
                    td: ({ children }) => <td className="p-3">{children}</td>,
                  }}
                >
                  {activePost.content}
                </ReactMarkdown>
              </div>

              {/* End status tag */}
              <div className="pt-6 mt-8 border-t border-zinc-900 flex flex-col sm:flex-row gap-3 sm:items-center justify-between text-xs text-zinc-600 font-bold mono">
                <span className="uppercase">MD5_INTEG: d41d8cd98f00b204e9800998ecf8427e // CRC32_OK</span>
                <span className="text-zinc-500">AYUSH_SECURITY_CENTRAL_END</span>
              </div>
            </div>

            {/* Bottom active action footer row */}
            <div className="bg-zinc-950 px-6 py-4 border-t border-zinc-900/60 z-10 flex gap-4 items-center justify-between">
              <span className="mono text-[10px] text-zinc-600 hidden md:block">ROUTING: VERIFIED_SSL_IPSEC</span>
              <button 
                onClick={() => setActivePost(null)}
                className="w-full md:w-auto bg-[#F97316]/5 hover:bg-[#F97316] text-[#F97316] hover:text-black border border-[#F97316]/30 hover:border-[#F97316] font-extrabold px-6 py-2.5 rounded transition-all mono text-xs uppercase shadow-[0_0_12px_rgba(249,115,22,0.05)] text-center cursor-pointer"
              >
                DISMISS SECURE DECRYPTOR
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
