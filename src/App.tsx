import React, { useState, useEffect, useRef } from "react";
import {
  Sparkles,
  Code,
  Play,
  Check,
  Zap,
  AlertTriangle,
  RotateCcw,
  DollarSign,
  Coins,
  LogOut,
  LogIn,
  Globe,
  Sliders,
  User,
  Cpu,
  Layers,
  Terminal,
  ArrowRight,
  Info,
  Shield,
  Lock
} from "lucide-react";
import { mockTemplates, AppTemplate } from "./data/mockTemplates";
import { PreviewSandbox } from "./components/PreviewSandbox";

export default function App() {
  // Application Templates
  const [activeTemplate, setActiveTemplate] = useState<AppTemplate>(mockTemplates[0]);
  const [code, setCode] = useState<string>(mockTemplates[0].code);
  const [appName, setAppName] = useState<string>(mockTemplates[0].appName);
  const [appDescription, setAppDescription] = useState<string>(mockTemplates[0].description);

  // User States & Mechanics
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [credits, setCredits] = useState(38400);
  const [showTopUp, setShowTopUp] = useState(false);
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [showAuthModal, setShowAuthModal] = useState(false);
  
  // Prompt Submission Settings
  const [prompt, setPrompt] = useState("");
  const [language, setLanguage] = useState("English");
  const [theme, setTheme] = useState("Sovereign Slate");
  const [generating, setGenerating] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Onboarding FAQ and Fuel Pack Tiers States
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [selectedFuelPackId, setSelectedFuelPackId] = useState<number>(10);

  // Manifestation Progress Logs Simulation
  const [logStep, setLogStep] = useState(0);
  const logs = [
    "DIALECTIC SECURING OF INFRASTRUCTURAL COORDINATES...",
    "SCANNING LIQUID TERRAIN & SERVER SECTORS...",
    "CONVENING DENSE REACT DOM NODES...",
    "CONSTITUTING TAILWIND DESIGN VIBRATIONS...",
    "ESTABLISHING SECURE WEB-ESTATE CORE STANDPIPE...",
    "ANCHOR DISPATCH COMPLETE. SOVEREIGN REALITY CONSOLIDATED!"
  ];

  // Visual Starfield particle generation loop
  const [stars, setStars] = useState<{ x: number; y: number; s: number; o: number }[]>([]);

  useEffect(() => {
    // Generate star coordinates
    const starArr = Array.from({ length: 80 }).map(() => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      s: Math.random() * 2 + 1,
      o: Math.random() * 0.8 + 0.2
    }));
    setStars(starArr);
  }, []);

  const handleTemplateSelect = (tmpl: AppTemplate) => {
    setActiveTemplate(tmpl);
    setCode(tmpl.code);
    setAppName(tmpl.appName);
    setAppDescription(tmpl.description);
    setErrorMsg(null);
  };

  // Triggers Generation Call
  const handleManifestSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setGenerating(true);
    setLogStep(0);
    setErrorMsg(null);

    // Simulate stepping logs
    const interval = setInterval(() => {
      setLogStep((prev) => {
        if (prev < logs.length - 1) return prev + 1;
        return prev;
      });
    }, 1200);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt,
          language,
          currentTheme: theme
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Establishment sequence faulted.");
      }

      // Deduct Credits
      setCredits((prev) => Math.max(0, prev - 1200));

      // Load results
      setAppName(data.appName);
      setAppDescription(data.description);
      setCode(data.code);

    } catch (err: any) {
      console.warn("Direct generation API error. Applying sovereign fallback template:", err.message);
      
      // Check if it's missing credentials and notify elegantly
      const isCredentialError = err.message.includes("credentials") || err.message.includes("GEMINI_API_KEY");
      
      setErrorMsg(
        isCredentialError
          ? "No registered GEMINI_API_KEY found. Operating in local sandbox simulation mode."
          : `Manifestation Engine is currently saturated. Serving simulated blueprint matching: "${prompt}"`
      );

      // Perform a luxurious simulated generation cycle finding closest preset or creating a custom dynamic preset
      setTimeout(() => {
        // Try to match templates keywords
        const lowerPrompt = prompt.toLowerCase();
        let matched = mockTemplates[0]; // Default to Speech Scriptorium
        
        if (lowerPrompt.includes("ledger") || lowerPrompt.includes("budget") || lowerPrompt.includes("asset") || lowerPrompt.includes("finance") || lowerPrompt.includes("uang")) {
          matched = mockTemplates[1];
        } else if (lowerPrompt.includes("translation") || lowerPrompt.includes("translate") || lowerPrompt.includes("wisdom") || lowerPrompt.includes("kedaulatan") || lowerPrompt.includes("kamus")) {
          matched = mockTemplates[2];
        }

        setAppName(`${matched.appName}`);
        setAppDescription(`[Simulated Sandbox Real-estate]: ${matched.description}`);
        
        // Wrap with a slight variations comment to represent custom state
        const commentPrefix = `/**\n * Manifested Web-Estate: ${matched.appName}\n * Customized toward prompt: "${prompt}"\n * Language: ${language} | Theme Vector: ${theme}\n */\n\n`;
        setCode(commentPrefix + matched.code);

        // Deduct simulated credits
        setCredits((prev) => Math.max(0, prev - 450));
      }, 5000);

    } finally {
      // Allow sequence animation to finish beautifully
      setTimeout(() => {
        clearInterval(interval);
        setGenerating(false);
      }, 5500);
    }
  };

  const handleBuyCredits = (amount: number, price: number) => {
    setCredits((prev) => prev + amount);
    setShowTopUp(false);
    alert(`Operational Node secured! +${amount.toLocaleString()} credits added to your Sovereign Balance.`);
  };

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authEmail) return;
    setIsLoggedIn(true);
    setShowAuthModal(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans relative overflow-x-hidden selection:bg-violet-600/30">
      
      {/* Cinematic Moving Background */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        
        {/* Particle Stars */}
        {stars.map((star, idx) => (
          <div
            key={idx}
            className="absolute bg-white rounded-full transition-opacity duration-1000"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.s}px`,
              height: `${star.s}px`,
              opacity: star.o,
              animation: `pulse ${Math.random() * 4 + 3}s infinite ease-in-out`
            }}
          />
        ))}

        {/* Moving Nebula Halos */}
        <div className="absolute -top-[20%] -left-[10%] w-[600px] h-[600px] rounded-full bg-indigo-900/10 blur-[130px] animate-pulse duration-[8000ms]" />
        <div className="absolute top-[40%] -right-[15%] w-[800px] h-[800px] rounded-full bg-violet-900/10 blur-[160px] animate-pulse duration-[12000ms]" />
        <div className="absolute -bottom-[20%] left-[20%] w-[500px] h-[500px] rounded-full bg-emerald-950/20 blur-[120px] animate-pulse duration-[10000ms]" />

        {/* Diagonal lines to convey digital structure */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Primary Header Segment */}
      <header className="relative z-10 w-full max-w-7xl mx-auto px-6 py-5 flex items-center justify-between border-b border-white/[0.05] bg-slate-950/40 backdrop-blur-md">
        
        {/* Brand Logo */}
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-violet-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-900/40 border border-violet-500/20">
            <span className="font-extrabold text-base tracking-widest text-white font-mono">K</span>
          </div>
          <div>
            <span className="font-bold text-lg text-slate-100 font-sans tracking-tight">
              Kingdom<span className="text-violet-400">.aiapps</span>
            </span>
          </div>
        </div>

        {/* Interface Mechanics (Auth & Balance Tracker) */}
        <div className="flex items-center space-x-4">
          
          {/* Credits Balance Indicator */}
          <button
            onClick={() => setShowTopUp(true)}
            className="flex items-center space-x-2 bg-slate-900/80 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 px-3.5 py-1.5 rounded-full transition-all group cursor-pointer"
            title="Sovereign Credit Balance - Click to top up"
          >
            <Coins className="w-3.5 h-3.5 text-amber-400 group-hover:scale-110 transition-transform" />
            <span className="text-[11px] font-mono font-medium text-slate-300">
              {credits.toLocaleString()} <span className="text-slate-500 text-[10px]">Credits</span>
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
          </button>

          {/* User Sign In and Sign Out Toggle */}
          {isLoggedIn ? (
            <div className="flex items-center space-x-3">
              <div className="hidden sm:flex items-center space-x-1.5 text-xs text-slate-400">
                <User className="w-3.5 h-3.5 text-violet-400" />
                <span className="font-mono">PsWilliamh@gmail.com</span>
              </div>
              <button
                onClick={() => setIsLoggedIn(false)}
                className="p-2 inline-flex items-center justify-center rounded-full bg-slate-900 border border-slate-800 text-slate-400 hover:text-rose-400 hover:border-rose-900 transition-all cursor-pointer"
                title="Disconnect Estate"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowAuthModal(true)}
              className="px-4 py-1.5 text-xs font-bold bg-violet-600 hover:bg-violet-500 active:scale-95 text-white rounded-full transition-all shadow-md shadow-violet-950/40 uppercase tracking-widest border border-violet-500/30 flex items-center gap-1.5 cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Sovereign Hub</span>
            </button>
          )}
        </div>
      </header>

      {/* Top Section - Majestic Vision Block & Cinematic Directive */}
      <section className="relative z-10 w-full max-w-5xl mx-auto px-6 pt-16 pb-12 text-center space-y-8">
        
        {/* Launch Pill */}
        <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/10 px-4 py-1.5 text-[11px] font-semibold text-indigo-300 border border-indigo-500/20 shadow-md">
          <Sparkles className="w-3.5 h-3.5 text-violet-400 animate-spin duration-[4000ms]" />
          <span>NOW LAUNCHING: VERSION 2.0 HUB</span>
        </div>

        {/* Primary Header Declarative typography */}
        <div className="space-y-4 max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
            Establish Your Digital Residence.<br />
            <span className="bg-gradient-to-r from-violet-400 via-indigo-300 to-cyan-400 bg-clip-text text-transparent">
              Build Your Digital-Web-App-Estate.
            </span>
          </h1>
          <p className="text-slate-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            From a single natural language prompt, manifest premium, self-contained functional app-estates in Indonesian or English with real-time browser sandbox compilation.
          </p>
        </div>

        {/* 2. HERO VIDEO PLAYER DESIGN */}
        <div className="max-w-3xl mx-auto rounded-2xl border border-slate-800/80 bg-slate-900/10 p-1.5 backdrop-blur-xl shadow-[0_0_35px_rgba(139,92,246,0.15)] ring-1 ring-violet-500/10 relative group transition-all duration-300 hover:border-violet-500/30">
          <div className="relative aspect-video rounded-[14px] overflow-hidden bg-slate-950 flex flex-col justify-between">
            {/* Ambient indicator lights */}
            <div className="absolute top-3 left-3 z-10 flex items-center gap-2 bg-slate-950/80 backdrop-blur px-3 py-1.5 rounded-full border border-slate-800/60">
              <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse"></span>
              <span className="text-[10px] font-mono font-bold text-slate-300 tracking-wider uppercase">Welcome Address</span>
            </div>
            
            <video 
              src="/videos/welcome-video.mp4"
              controls 
              playsInline 
              preload="auto"
              className="w-full h-full object-cover rounded-[14px]"
              poster="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200"
            >
              Your browser does not support the HTML5 video tag.
            </video>
          </div>
        </div>

        {/* Active Cinematic Vision Quote and Card */}
        <div className="max-w-xl mx-auto p-0.5 rounded-2xl bg-gradient-to-r from-violet-500/20 via-slate-800 to-cyan-500/20 shadow-xl shadow-slate-950/60 backdrop-blur-lg">
          <div className="bg-slate-950/90 rounded-[14px] p-6 space-y-4 text-center border border-slate-900 relative overflow-hidden group">
            
            <div className="absolute top-2 left-3 text-[9px] font-mono text-slate-600 tracking-widest uppercase">
              SOVEREIGN VISIONARY DIRECTIVE
            </div>

            <div className="space-y-2 pt-3">
              <p className="text-sm md:text-md italic text-slate-300 leading-relaxed font-sans">
                "The question is not, What Can The Software Or App DO, But it is...
                <span className="block mt-1 font-bold text-amber-400 not-italic uppercase tracking-wide">
                  WHAT DOES THE SOUL SEE?"
                </span>
              </p>
              <p className="text-[10px] font-mono uppercase text-slate-500 tracking-widest">
                — KINGDOM.AIAPPS ENGINE V2.0
              </p>
            </div>
            
          </div>
        </div>

      </section>

      {/* Main Core Generation Split Screen Workspace Column */}
      <section className="relative z-10 w-full max-w-7xl mx-auto px-6 pb-20">
        
        {/* Workspace Label */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-900 pb-4">
          <div className="flex items-center space-x-2">
            <Cpu className="w-5 h-5 text-violet-400" />
            <h2 className="text-lg font-bold tracking-tight text-slate-200">
              Symphonizer App Sandbox Engine
            </h2>
          </div>
          <div className="text-xs text-slate-400 font-mono flex items-center gap-2">
            <span>Runtime Stage: </span>
            <span className="px-2 py-0.5 rounded bg-emerald-950/50 text-emerald-400 border border-emerald-900">
              Compiling Online
            </span>
          </div>
        </div>

        {/* SIDE-BY-SIDE FUNCTIONAL WORKSPACE CONTAINER */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT PANEL (The Symphony Chat Engine) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Input Capsule Engine card */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900/30 p-6 backdrop-blur-md space-y-6">
              
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-mono text-slate-400 tracking-widest flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 text-violet-400" />
                  Chat Symphony Input
                </span>
                <span className="text-[10px] font-mono text-slate-500">Bolt-style generation</span>
              </div>

              {/* Chat Input Capsule Form */}
              <form onSubmit={handleManifestSubmit} className="space-y-4">
                
                <div className="relative">
                  <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Describe any sovereign web-app (e.g. Help me build a bilingual text-to-speech app with three voices...)"
                    rows={4}
                    disabled={generating}
                    className="w-full bg-slate-950/80 border border-slate-800 focus:border-violet-600 rounded-xl p-4 pr-12 text-xs md:text-sm text-slate-100 placeholder:text-slate-500 font-sans transition-all focus:outline-none resize-none shadow-inner h-[110px]"
                  />
                  <div className="absolute bottom-3 right-3 flex items-center space-x-2">
                    {/* Character or helper count inside input */}
                    <span className="text-[9px] font-mono text-slate-600">
                      {prompt.length} chars
                    </span>
                  </div>
                </div>

                {/* Sub-parameters menu */}
                <div className="grid grid-cols-2 gap-3 bg-slate-950/75 p-3 rounded-xl border border-white/[0.03]">
                  <div>
                    <label className="block text-[9px] text-slate-500 uppercase font-mono mb-1">Target Language</label>
                    <select
                      value={language}
                      onChange={(e) => setLanguage(e.target.value)}
                      disabled={generating}
                      className="w-full bg-slate-900 border border-slate-800 rounded px-2 py-1 text-xs text-slate-300 focus:outline-none"
                    >
                      <option value="English">English</option>
                      <option value="Bahasa Indonesia">Bahasa Indonesia</option>
                      <option value="Bilingual Mixed">Bilingual (Mixed)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[9px] text-slate-500 uppercase font-mono mb-1">Visual Theme Vector</label>
                    <select
                      value={theme}
                      onChange={(e) => setTheme(e.target.value)}
                      disabled={generating}
                      className="w-full bg-slate-900 border border-slate-800 rounded px-2 py-1 text-xs text-slate-300 focus:outline-none"
                    >
                      <option value="Sovereign Slate">Sovereign Slate</option>
                      <option value="Mystic Amethyst">Mystic Amethyst</option>
                      <option value="Tenggara Emerald">Tenggara Emerald</option>
                      <option value="Deep Cosmos">Deep Cosmos</option>
                    </select>
                  </div>
                </div>

                {/* Sparkling Manifestation trigger button */}
                <button
                  type="submit"
                  disabled={generating || !prompt.trim()}
                  className={`w-full py-3.5 px-4 rounded-xl text-white text-xs font-bold uppercase tracking-widest transition-all duration-300 transform shadow-lg flex items-center justify-center gap-2 cursor-pointer ${
                    generating 
                      ? "bg-slate-800 text-slate-500 cursor-not-allowed scale-[0.98]" 
                      : prompt.trim()
                      ? "bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 md:hover:scale-[1.01] shadow-violet-950/40"
                      : "bg-slate-900 text-slate-500 border border-slate-800/80 cursor-not-allowed"
                  }`}
                >
                  {generating ? (
                    <>
                      <div className="w-4 h-4 rounded-full border-2 border-slate-500 border-t-white animate-spin"></div>
                      <span>Manifesting Sovereign Soil...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 text-violet-400 group-hover:animate-bounce" />
                      <span>Manifest Sovereign App-Estate</span>
                    </>
                  )}
                </button>
              </form>

              {/* Active Manifestation Pipeline Logger Sequence (Visible ONLY when generating app) */}
              {generating && (
                <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-3 animate-pulse duration-[1500ms]">
                  <div className="flex items-center justify-between text-[10px] font-mono text-indigo-400 font-bold border-b border-slate-900 pb-1.5">
                    <span>TRANSMITTING OPERATIONAL CODE...</span>
                    <span>PIPELINE ENGINE V2</span>
                  </div>
                  <div className="space-y-1.5">
                    {logs.map((stepMsg, sIdx) => {
                      const isComplete = logStep > sIdx;
                      const isActive = logStep === sIdx;
                      return (
                        <div key={sIdx} className="flex items-center space-x-2 text-[10px] font-mono">
                          {isComplete ? (
                            <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          ) : isActive ? (
                            <div className="w-3.5 h-3.5 rounded-full border-2 border-indigo-400 border-t-transparent animate-spin shrink-0"></div>
                          ) : (
                            <span className="w-3.5 h-3.5 border border-slate-800 rounded-full block shrink-0"></span>
                          )}
                          <span className={isComplete ? "text-slate-400 line-through" : isActive ? "text-violet-400 font-bold" : "text-slate-600"}>
                            {stepMsg}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Graceful sandbox warning indicator banner */}
              {errorMsg && (
                <div className="p-3.5 rounded-xl bg-violet-950/20 border border-violet-800 text-[11px] text-violet-300 flex items-start gap-2">
                  <Info className="w-4 h-4 text-violet-400 mt-0.5 shrink-0" />
                  <p className="leading-relaxed">{errorMsg}</p>
                </div>
              )}

            </div>

            {/* Premium Seed Templates presets layout block */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs px-1">
                <span className="font-semibold text-slate-400 uppercase tracking-widest font-mono">PRE-ARCHITECTED PLOTS</span>
                <span className="text-slate-500 text-[10px]">Instant Landings</span>
              </div>
              <div className="grid grid-cols-1 gap-3">
                {mockTemplates.map((tmpl) => (
                  <button
                    key={tmpl.id}
                    onClick={() => handleTemplateSelect(tmpl)}
                    className={`p-4 text-left rounded-xl transition-all border flex items-start gap-3.5 cursor-pointer hover:border-violet-500/35 hover:bg-slate-900/30 ${
                      activeTemplate.id === tmpl.id
                        ? "bg-slate-900/95 border-violet-500/50 shadow-md"
                        : "bg-slate-900/30 border-slate-800/80"
                    }`}
                  >
                    <div className="p-2 rounded-lg bg-slate-950 shadow-inner">
                      <Code className="w-4 h-4 text-cyan-400" />
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-bold text-slate-100">{tmpl.appName}</h4>
                        {activeTemplate.id === tmpl.id && (
                          <span className="text-[8px] font-mono text-emerald-400 bg-emerald-950/40 border border-emerald-900 px-1 py-0.5 rounded uppercase">
                            Active Stage
                          </span>
                        )}
                      </div>
                      <p className="text-[10px] text-slate-400 line-clamp-2 leading-relaxed">
                        {tmpl.description}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* RIGHT PANEL (The Live Preview Container) */}
          <div className="lg:col-span-7">
            
            {/* Direct code preview stage */}
            <div className="space-y-4">
              
              <div className="p-4 bg-slate-900/40 rounded-2xl border border-slate-800/60 backdrop-blur-md flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div>
                  <span className="text-[9px] font-mono uppercase bg-slate-950 border border-slate-800 text-cyan-400 px-2 py-0.5 rounded font-semibold tracking-wider">
                    ESTATE SPECIFICATIONS
                  </span>
                  <h3 className="text-sm font-semibold text-slate-100 mt-1.5">{appName}</h3>
                  <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">{appDescription}</p>
                </div>
              </div>

              {/* The Live Interactive Sandbox Stage Component */}
              <PreviewSandbox code={code} appName={appName} />

            </div>

          </div>

        </div>

      </section>

      {/* 2. ADDITION: THE ONBOARDING KNOWLEDGE BASE (FAQ ACCORDIONS) */}
      <section className="relative z-10 w-full max-w-4xl mx-auto px-6 py-12 border-t border-slate-900/60 transition-all">
        <div className="text-center space-y-3 mb-10">
          <span className="text-[11px] font-bold text-indigo-400 uppercase tracking-[0.2em] font-mono block">
            ONBOARDING KNOWLEDGE BASE
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white font-sans leading-tight">
            Common Questions &amp; Sovereign Directives I
          </h2>
          <p className="text-slate-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            Get answers to core concepts regarding sandbox cloud isolation, domain deeds, and software scale.
          </p>
        </div>

        <div className="space-y-4 max-w-3xl mx-auto">
          {[
            {
              title: "What is an App-Estate?",
              answer: "An App-Estate is a sovereign, self-contained digital application unit. Instead of renting features from centralized platforms, you deploy isolated web containers that you fully control and own permanently."
            },
            {
              title: "How do credits and fuel work?",
              answer: "Credits fuel the Live Build AI chat container, enabling real-time code synthesis, compilation, and sandbox updates. Your preloaded capital directly powers these computational operations."
            },
            {
              title: "Do I get full ownership of my code?",
              answer: "Yes, absolute ownership. There are no proprietary lock-ins or licensing rails. You can export your full repository code as a standalone asset anytime."
            },
            {
              title: "How does the custom domain configuration work?",
              answer: "Your custom .kingdomaiapps.com domain acts as a permanent cryptographic deed. It maps isolated virtual machine clusters directly to your custom brand identity with zero third-party override."
            }
          ].map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div 
                key={idx}
                className="rounded-2xl border border-slate-800/80 bg-slate-900/20 backdrop-blur-md overflow-hidden transition-all duration-300 hover:border-violet-500/20 hover:bg-slate-900/40"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none group"
                >
                  <span className="text-sm md:text-base font-bold text-slate-100 group-hover:text-violet-300 transition-colors">
                    {item.title}
                  </span>
                  <div className="w-8 h-8 rounded-full border border-slate-800 flex items-center justify-center text-slate-400 group-hover:text-white group-hover:border-slate-700 transition-all shrink-0">
                    <span className="text-lg font-mono font-bold leading-none select-none">
                      {isOpen ? "−" : "+"}
                    </span>
                  </div>
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 text-xs md:text-sm text-slate-400 leading-relaxed border-t border-slate-950/40 pt-4 animate-in fade-in duration-300">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. ADDITION: THE CORE VALUE CARD BLOCKS */}
      <section className="relative z-10 w-full max-w-5xl mx-auto px-6 py-12 border-t border-slate-900/60">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1: Private Cloud Isolation */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/35 p-8 backdrop-blur-md space-y-4 hover:border-violet-500/20 hover:bg-slate-900/45 transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-violet-600/10 border border-violet-500/20 flex items-center justify-center text-violet-400 shrink-0">
              <Shield className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-100">Private Cloud Isolation</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Every estate is deployed inside its own dedicated sandboxed environment. Your applications run securely within an isolated micro-virtual machine boundary with complete privacy protection.
            </p>
          </div>

          {/* Card 2: Sovereign Asset Ownership */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/35 p-8 backdrop-blur-md space-y-4 hover:border-indigo-500/20 hover:bg-slate-900/45 transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 shrink-0">
              <Globe className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-100">Sovereign Asset Ownership</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Your domain serves as a permanent cryptographic deed of ownership. Map your custom .kingdomaiapps.com address directly to isolated application assets and decentralized identity systems with zero third-party override.
            </p>
          </div>
        </div>
      </section>

      {/* 4. ADDITION: THE PHILOSOPHY SECTION */}
      <section className="relative z-10 w-full max-w-5xl mx-auto px-6 py-16 border-t border-slate-900/60">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* Column 1: Philosophy Content */}
          <div className="space-y-6 text-left">
            <div className="text-[11px] font-mono tracking-[0.25em] text-amber-500/90 uppercase font-bold">
              WHAT DOES THE SOUL SEE
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white font-sans leading-tight">
              The Law of <span className="bg-gradient-to-r from-amber-400 via-amber-200 to-yellow-500 bg-clip-text text-transparent">Digital Territory</span>
            </h2>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed font-sans opacity-95">
              We believe the internet is not merely a data stream; it is an infinite grid of sovereign territory. A domain name is more than an address—it is your permanent digital identity, your legal deed, and the baseline anchor of your real estate asset. In an era of centralized tech rental, Kingdom.aiapps returns absolute ownership to the creator. Your knowledge, your domain, your unbending digital estate.
            </p>
          </div>

          {/* Column 2: Sovereign Avatar Loop */}
          <div className="relative rounded-2xl border border-slate-800/80 bg-slate-950 p-1.5 shadow-[0_0_30px_rgba(245,158,11,0.12)] ring-1 ring-amber-500/10 overflow-hidden aspect-video flex items-center justify-center">
            {/* Ambient indicator lights */}
            <div className="absolute top-3 left-3 z-10 flex items-center gap-2 bg-slate-950/80 backdrop-blur px-2.5 py-1 rounded-full border border-slate-800/60">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"></span>
              <span className="text-[9px] font-mono font-bold text-amber-400 tracking-wider uppercase">Sovereign Avatar</span>
            </div>

            <video
              src="/videos/Sovereign-owner.mp4"
              autoPlay
              loop
              muted
              playsInline
              controls={false}
              className="w-full h-full object-cover rounded-xl"
            >
              Your browser does not support the HTML5 video tag.
            </video>
          </div>
        </div>
      </section>

      {/* 5. ADDITION: DEPLOYMENT STEP & FUEL PRICING TIERS */}
      <section className="relative z-10 w-full max-w-4xl mx-auto px-6 py-12 border-t border-slate-900/60 overflow-hidden">
        
        {/* Step Card: 04 Dominate Web */}
        <div className="max-w-2xl mx-auto rounded-2xl border border-slate-800 bg-slate-900/30 p-8 relative overflow-hidden group mb-12 hover:border-violet-500/20 transition-all duration-300">
          <div className="absolute right-6 bottom-[-20px] text-[10rem] font-black font-mono text-slate-950/35 select-none pointer-events-none group-hover:scale-105 transition-transform duration-500">
            04
          </div>
          <div className="flex items-start gap-5 relative z-10 font-sans">
            <div className="w-10 h-10 rounded-xl bg-violet-600/15 border border-violet-500/20 text-sm font-mono font-extrabold text-violet-400 flex items-center justify-center shrink-0">
              04
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-slate-100">Dominate Web</h3>
              <p className="text-xs md:text-sm text-slate-400 leading-relaxed max-w-md">
                Launch your application live to the global map.
              </p>
            </div>
          </div>
        </div>

        {/* Section Header message */}
        <div className="text-center space-y-4 max-w-2xl mx-auto mb-10">
          <div className="w-10 h-10 rounded-full bg-violet-600/15 border border-violet-500/20 flex items-center justify-center text-violet-400 mx-auto">
            <Globe className="w-5 h-5 animate-pulse" />
          </div>
          <h2 className="text-xl md:text-2xl font-bold tracking-tight text-slate-200 leading-relaxed">
            Verify Domain Territory. Establish your digital residency and lock down your sovereign kingdom estate and activate live build A.I. chat container.
          </h2>
        </div>

        {/* Preloaded Capital and Fuel Packs */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/10 backdrop-blur p-8 space-y-8 relative max-w-3xl mx-auto">
          {/* Real-time map contours styling background */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none rounded-2xl" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { id: 5, price: 5, credits: 5000, badge: "STARTER PACK" },
              { id: 10, price: 10, credits: 11000, badge: "+10% BONUS VALUE" },
              { id: 15, price: 15, credits: 17500, badge: "+16% POPULAR CHOICE" },
              { id: 20, price: 20, credits: 25000, badge: "+25% BEST UTILITY" }
            ].map((pack) => {
              const isSelected = selectedFuelPackId === pack.id;
              return (
                <button
                  key={pack.id}
                  type="button"
                  onClick={() => setSelectedFuelPackId(pack.id)}
                  className={`relative p-5 rounded-2xl border text-left transition-all duration-300 flex flex-col justify-between h-36 cursor-pointer ${
                    isSelected 
                      ? "bg-slate-900/80 border-violet-500/70 shadow-lg shadow-violet-950/20 scale-[1.02]" 
                      : "bg-slate-900/30 border-slate-800 hover:border-slate-700/80 hover:bg-slate-900/40"
                  }`}
                >
                  <div className="flex items-start justify-between w-full">
                    <span className="text-xl font-extrabold text-slate-100 font-mono">
                      ${pack.price} USD
                    </span>
                    {isSelected && (
                      <span className="w-2.5 h-2.5 rounded-full bg-violet-400 animate-ping" />
                    )}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-100 font-mono">
                      {pack.credits.toLocaleString()} Credits
                    </div>
                    <div className={`text-[10px] uppercase font-mono tracking-wider font-semibold mt-1 ${
                      isSelected ? "text-violet-400" : "text-slate-500"
                    }`}>
                      {pack.badge}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Locked indicators side by side */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-6 border-t border-slate-900/80 relative z-10">
            <div className="space-y-1">
              <span className="block text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                Preloaded Capital Status
              </span>
              <span className="text-md font-extrabold text-slate-200 font-mono">
                Estate Preloaded Capital: <span className="text-emerald-400">$0.00 USD</span>
              </span>
            </div>
            
            <button
              type="button"
              onClick={() => {
                const targetPack = [
                  { id: 5, price: 5, credits: 5000 },
                  { id: 10, price: 10, credits: 11000 },
                  { id: 15, price: 15, credits: 17500 },
                  { id: 20, price: 20, credits: 25000 }
                ].find(p => p.id === selectedFuelPackId);

                if (targetPack) {
                  setCredits(prev => prev + targetPack.credits);
                  alert(`Sovereign Order Logged!\n\nLocking in Pack: ${targetPack.credits.toLocaleString()} Credits added directly to your container. Digital territorial dominance secured!`);
                }
              }}
              className="px-8 py-3 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 active:scale-[0.98] text-white text-xs font-bold uppercase tracking-widest transition-all shadow-lg shadow-violet-950/40 flex items-center gap-2 cursor-pointer border border-violet-500/30"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Lock in Pack</span>
            </button>
          </div>

        </div>
      </section>

      {/* Bento Grid Features / Statistics Segment */}
      <section className="relative z-10 w-full max-w-7xl mx-auto px-6 py-12 border-t border-slate-900 bg-slate-950/20 backdrop-blur">
        
        {/* Section label */}
        <div className="text-center space-y-2 mb-12">
          <span className="text-[9px] font-mono uppercase tracking-widest text-violet-400">Hub Telemetry</span>
          <h2 className="text-xl md:text-2xl font-bold tracking-tight text-white">Sovereignty Metrics</h2>
        </div>

        {/* High-frequency Statistics bento tiles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: Projected software market opportunity */}
          <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900/20 backdrop-blur hover:border-slate-700 transition-all text-center space-y-3 flex flex-col justify-center">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">PROJECTED OPPORTUNITY</span>
            <p className="text-3xl md:text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-400 font-mono">
              $1.3 TRILLION
            </p>
            <p className="text-xs text-slate-400 leading-relaxed max-w-xs mx-auto">
              Projected global software market ecosystem space awaiting sovereign software residence.
            </p>
          </div>

          {/* Card 2: Dispatch Setup speed */}
          <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900/20 backdrop-blur hover:border-slate-700 transition-all text-center space-y-3 flex flex-col justify-center">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">ANCHOR DISPATCH SPEED</span>
            <p className="text-3xl md:text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-500 font-mono">
              &lt; 15 MIN
            </p>
            <p className="text-xs text-slate-400 leading-relaxed max-w-xs mx-auto">
              Average setup and dispatch time to anchor and consolidate a brand new webapp-estate.
            </p>
          </div>

          {/* Card 3: Sovereign Control Guarantee */}
          <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900/20 backdrop-blur hover:border-slate-700 transition-all text-center space-y-3 flex flex-col justify-center">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">CONTROL & ASSURANCE</span>
            <p className="text-3xl md:text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#10b981] to-[#34d399] font-mono">
              100% SOVEREIGN
            </p>
            <p className="text-xs text-slate-400 leading-relaxed max-w-xs mx-auto">
              Absolute, unbending ownership and leverage over your dynamic application assets and data vectors.
            </p>
          </div>

        </div>

      </section>

      {/* Dynamic Video Showcase / Demonstration segment */}
      <section className="relative z-10 w-full max-w-4xl mx-auto px-6 py-12 mb-20">
        <div className="rounded-2xl border border-slate-800/80 bg-slate-900/20 p-6 backdrop-blur space-y-4">
          <div className="flex items-center space-x-2">
            <VideoIcon className="w-5 h-5 text-violet-400" />
            <h3 className="text-xs font-semibold text-slate-300 uppercase tracking-widest font-mono">
              Sovereign Sovereign Hub Overview Video
            </h3>
          </div>
          
          {/* Real Purple-framed Video Player Container */}
          <div className="relative rounded-xl overflow-hidden aspect-video border border-violet-500/30 bg-slate-950 flex items-center justify-center group shadow-[0_0_25px_rgba(139,92,246,0.1)]">
            {/* Ambient indicator lights */}
            <div className="absolute top-3 left-3 z-10 flex items-center gap-2 bg-slate-950/80 backdrop-blur px-3 py-1.5 rounded-full border border-slate-800/60">
              <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse"></span>
              <span className="text-[10px] font-mono font-bold text-slate-300 tracking-wider uppercase">Sovereign Hub Overview</span>
            </div>

            <video 
              src="/videos/AI-partner.mp4"
              controls 
              playsInline 
              preload="auto"
              className="w-full h-full object-cover rounded-xl"
              poster="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop"
            >
              Your browser does not support the HTML5 video tag.
            </video>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 w-full border-t border-slate-900 bg-slate-950/80 py-8 px-6 text-center text-xs text-slate-500">
        <p className="font-mono">
          &copy; 2026 Kingdom AI Apps 2.0. Manifested with sovereign digital rights by PsWilliamh.
        </p>
        <p className="text-[10px] text-slate-600 mt-1 font-mono">
          No pipeline. No technical rails. Zero backend noise. Absolute Ownership over Web-Estates.
        </p>
      </footer>

      {/* TOOL MODAL : Credit top-up drawer console */}
      {showTopUp && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md p-6 relative overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
            
            <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-amber-500/10 blur-2xl" />

            <div className="flex items-center space-x-2 text-amber-400">
              <Coins className="w-5 h-5 text-amber-400 animate-bounce" />
              <h3 className="font-bold text-slate-100 text-lg">Top Up Manifestation Credits</h3>
            </div>
            
            <p className="text-xs text-slate-400 mt-2">
              Exchange sovereign capital for operational compute cycles. Generate and scale web estate templates instantly.
            </p>

            {/* Credits Plan Options */}
            <div className="space-y-3 mt-4">
              <button
                onClick={() => handleBuyCredits(15000, 10)}
                className="w-full p-3 bg-slate-950 hover:bg-slate-950/80 rounded-xl border border-slate-800 hover:border-amber-500/40 text-left flex items-center justify-between transition-all group"
              >
                <div>
                  <p className="font-bold text-slate-200 text-xs text-white">Sovereign Plotter Tier</p>
                  <p className="text-[10px] text-slate-400 font-mono">15,000 Generation Credits</p>
                </div>
                <span className="text-xs font-mono font-bold bg-amber-500/10 border border-amber-500/20 text-amber-400 px-3 py-1 rounded">
                  $10 USD
                </span>
              </button>

              <button
                onClick={() => handleBuyCredits(50000, 30)}
                className="w-full p-3 bg-slate-950 hover:bg-slate-950/80 rounded-xl border border-slate-800 hover:border-amber-500/40 text-left flex items-center justify-between transition-all group"
              >
                <div>
                  <div className="flex items-center space-x-1.5">
                    <p className="font-bold text-slate-200 text-xs text-white">Digital Overlord Tier</p>
                    <span className="text-[8px] bg-violet-600 font-semibold px-1 py-0.5 rounded text-white uppercase tracking-widest font-mono">Popular</span>
                  </div>
                  <p className="text-[10px] text-slate-400 font-mono">50,000 Generation Credits</p>
                </div>
                <span className="text-xs font-mono font-bold bg-amber-500/10 border border-amber-500/20 text-amber-400 px-3 py-1 rounded">
                  $30 USD
                </span>
              </button>

              <button
                onClick={() => handleBuyCredits(150000, 75)}
                className="w-full p-3 bg-slate-950 hover:bg-slate-950/80 rounded-xl border border-slate-800 hover:border-amber-500/40 text-left flex items-center justify-between transition-all group"
              >
                <div>
                  <p className="font-bold text-slate-200 text-xs text-white">Supreme Estate Monarch</p>
                  <p className="text-[10px] text-slate-400 font-mono">150,000 Generation Credits</p>
                </div>
                <span className="text-xs font-mono font-bold bg-amber-500/10 border border-amber-500/20 text-amber-400 px-3 py-1 rounded">
                  $75 USD
                </span>
              </button>
            </div>

            <div className="flex items-center space-x-3 mt-6">
              <button
                onClick={() => setShowTopUp(false)}
                className="flex-1 py-2 rounded-xl text-xs font-bold bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-400 text-center cursor-pointer transition-all"
              >
                Dismiss console
              </button>
            </div>

          </div>
        </div>
      )}

      {/* TOOL MODAL: User Auth Authentication Form */}
      {showAuthModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-sm p-6 relative overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
            
            <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-violet-500/10 blur-2xl" />

            <div className="flex items-center space-x-2 text-violet-400">
              <User className="w-5 h-5 text-violet-400" />
              <h3 className="font-bold text-slate-100 text-lg">Sovereign Residence Gate</h3>
            </div>
            
            <p className="text-xs text-slate-400 mt-2">
              Log in to securely anchor and bind generated applications to your permanent digital residency profile.
            </p>

            <form onSubmit={handleAuthSubmit} className="space-y-4 mt-4">
              <div>
                <label className="block text-[10px] uppercase tracking-wider font-mono text-slate-500 mb-1">Estate Email Login</label>
                <input
                  type="email"
                  required
                  placeholder="e.g. PsWilliamh@gmail.com"
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-violet-500 font-mono"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-wider font-mono text-slate-500 mb-1">Passkey Credentials</label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-violet-500 font-mono"
                />
              </div>

              <div className="flex space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAuthModal(false)}
                  className="flex-1 py-2 rounded-lg text-xs font-bold bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-400 text-center transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 rounded-lg text-xs font-bold bg-violet-600 hover:bg-violet-500 text-white text-center transition-all cursor-pointer"
                >
                  Enter Residence
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
}

// Inline Helper Web Video Scribe Icon
function VideoIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m22 8-6 4 6 4V8Z" />
      <rect width="14" height="12" x="2" y="6" rx="2" ry="2" />
    </svg>
  );
}
