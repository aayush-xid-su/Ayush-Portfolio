import { useEffect, useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import SkillsStack from "./components/SkillsStack";
import EducationInternship from "./components/EducationInternship";
import Research from "./components/Research";
import Certifications from "./components/Certifications";
import LatestPosts from "./components/LatestPosts";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import AllProjects from "./components/AllProjects";
import AllCertifications from "./components/AllCertifications";
import AllLatestPosts from "./components/AllLatestPosts";
import Loader from "./components/Loader";

// Import the visitor tracker hook
import { useVisitorTracker } from './hooks/useVisitorTracker';

export default function App() {
  const [systemTime, setSystemTime] = useState("");
  const [viewMode, setViewMode] = useState<"home" | "all-projects" | "all-certifications" | "all-posts">("home");
  const [loading, setLoading] = useState(true);

  // Activate visitor tracking with IP + full system details
  useVisitorTracker();

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3500); // 3.5 seconds loading screen
    return () => clearTimeout(timer);
  }, []);


  // Handle hash changes for navigation between pages
  useEffect(() => {
    function handleHash() {
      const hash = window.location.hash;
      if (hash === "#all-projects") {
        setViewMode("all-projects");
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (hash === "#all-certifications") {
        setViewMode("all-certifications");
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (hash === "#all-posts") {
        setViewMode("all-posts");
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        setViewMode("home");
        // If it's a specific anchor hash on the home page, wait a tiny bit to scroll
        if (hash && hash !== "#") {
          const element = document.querySelector(hash);
          if (element) {
            setTimeout(() => {
              element.scrollIntoView({ behavior: "smooth" });
            }, 50);
          }
        }
      }
    }

    handleHash();
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  // Keep a running live UTC timestamp clock in the header
  useEffect(() => {
    function updateClock() {
      const now = new Date();
      // Format as YYYY-MM-DD HH:MM:SS UTC
      const yyyy = now.getUTCFullYear();
      const mm = String(now.getUTCMonth() + 1).padStart(2, '0');
      const dd = String(now.getUTCDate()).padStart(2, '0');
      const hh = String(now.getUTCHours()).padStart(2, '0');
      const min = String(now.getUTCMinutes()).padStart(2, '0');
      const sec = String(now.getUTCSeconds()).padStart(2, '0');
      
      setSystemTime(`${yyyy}-${mm}-${dd} ${hh}:${min}:${sec} UTC`);
    }

    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  // Typing animation for the browser tab title bar ("AYUSH DAS")
  useEffect(() => {
    const text = "AYUSH DAS";
    let index = 0;
    let deleting = false;
    let timeoutId: ReturnType<typeof setTimeout>;

    function animateTitle() {
      if (!deleting) {
        document.title = text.substring(0, index + 1);
        index++;

        if (index === text.length) {
          deleting = true;
          timeoutId = setTimeout(animateTitle, 1500); // Pause before deleting
          return;
        }
      } else {
        document.title = text.substring(0, index - 1);
        index--;

        if (index === 0) {
          deleting = false;
        }
      }

      timeoutId = setTimeout(animateTitle, deleting ? 120 : 180);
    }

    animateTitle();

    return () => {
      clearTimeout(timeoutId);
    };
  }, []);

  return (
    <div className="bg-[#0A0A0A] text-zinc-100 min-h-screen selection:bg-[#F97316] selection:text-black transition-colors duration-300 overflow-x-hidden relative">
      {loading && <Loader />}

      {/* Absolute floating Scanline simulator filter */}

      <div className="fixed inset-0 pointer-events-none opacity-20 z-50">
        <div className="scanline"></div>
      </div>

      {/* Navigation header */}
      <Header systemTime={systemTime} onHomeClick={() => setViewMode("home")} />

      {/* Main Container blocks */}
      <main className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 py-8 md:py-12">
        {viewMode === "all-projects" ? (
          <AllProjects />
        ) : viewMode === "all-certifications" ? (
          <AllCertifications />
        ) : viewMode === "all-posts" ? (
          <AllLatestPosts />
        ) : (
          <div className="space-y-24 md:space-y-32 animate-fade-in">
            {/* About Hero block */}
            <Hero />

            {/* Selected Projects */}
            <Projects />

            {/* Technology Stack Grid */}
            <SkillsStack />

            {/* Education & Industry internships */}
            <EducationInternship />

            {/* Master Scholarly Research */}
            <Research />

            {/* Global Security Certifications */}
            <Certifications />

            {/* Latest walk-through blogs */}
            <LatestPosts />

            {/* Outbound connect layout */}
            <Contact />
          </div>
        )}
      </main>

      {/* Persistent global footer */}
      <Footer />
    </div>
  );
}