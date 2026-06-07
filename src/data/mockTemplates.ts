export interface AppTemplate {
  id: string;
  appName: string;
  description: string;
  code: string;
}

export const mockTemplates: AppTemplate[] = [
  {
    id: "tts-studio",
    appName: "Sovereign Vocal Scriptorium",
    description: "A bilingual English-Indonesian Speech synthesis studio featuring dynamic voice tuning, custom presets, soundwave visualization, and real-time playback logs.",
    code: `import React, { useState, useEffect, useRef } from 'react';

export default function App() {
  const [text, setText] = useState('Welcome to your sovereign web-estate. The software you build represents absolute ownership.');
  const [language, setLanguage] = useState('en');
  const [voiceName, setVoiceName] = useState('');
  const [rate, setRate] = useState(1);
  const [pitch, setPitch] = useState(1);
  const [volume, setVolume] = useState(0.8);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechLog, setSpeechLog] = useState([
    { id: 1, text: 'Establish your digital residence. Build your app estate.', lang: 'en', timestamp: '15:47', voice: 'Queen English' },
    { id: 2, text: 'Kedaulatan digital adalah kebebasan mutlak bagi setiap jiwa.', lang: 'id', timestamp: '15:49', voice: 'Indonesian Aura' }
  ]);
  const [voices, setVoices] = useState([]);
  const canvasRef = useRef(null);
  const animRef = useRef(null);

  useEffect(() => {
    function loadVoices() {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        const availableVoices = window.speechSynthesis.getVoices();
        setVoices(availableVoices);
        if (availableVoices.length > 0) {
          const defaultVoice = availableVoices.find(v => v.lang.startsWith('en')) || availableVoices[0];
          setVoiceName(defaultVoice.name);
        }
      }
    }
    loadVoices();
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let phase = 0;

    function renderWave() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.lineWidth = 2;
      const waveCount = 3;
      for (let w = 0; w < waveCount; w++) {
        ctx.beginPath();
        const amplitude = isSpeaking ? (25 - w * 6) : 3;
        const frequency = isSpeaking ? (0.015 + w * 0.005) : 0.008;
        ctx.strokeStyle = w === 0 
          ? 'rgba(139, 92, 246, 0.8)' 
          : w === 1 
          ? 'rgba(6, 182, 212, 0.6)'  
          : 'rgba(236, 72, 153, 0.4)';

        for (let x = 0; x < canvas.width; x++) {
          const y = (canvas.height / 2) + Math.sin(x * frequency + phase) * amplitude;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      phase += isSpeaking ? 0.08 : 0.02;
      animRef.current = requestAnimationFrame(renderWave);
    }
    renderWave();
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isSpeaking]);

  const handleSpeak = () => {
    if (typeof window === 'undefined' || !window.speechSynthesis) {
      alert('Speech Synthesis API is not supported in this browser.');
      return;
    }
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    if (!text.trim()) return;

    const utterance = new SpeechSynthesisUtterance(text);
    const selectedVoice = voices.find(v => v.name === voiceName);
    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }
    utterance.rate = rate;
    utterance.pitch = pitch;
    utterance.volume = volume;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => {
      setIsSpeaking(false);
      const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setSpeechLog(prev => [
        {
          id: Date.now(),
          text: text,
          lang: language,
          timestamp: timeStr,
          voice: selectedVoice ? selectedVoice.name.split(' ')[0] : 'System Preset'
        },
        ...prev
      ]);
    };
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  const selectPreset = (presetText, presetLang) => {
    setText(presetText);
    setLanguage(presetLang);
    const matchedVoice = voices.find(v => v.lang.startsWith(presetLang));
    if (matchedVoice) {
      setVoiceName(matchedVoice.name);
    }
  };

  const stopSpeak = () => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  const filteredVoices = voices.filter(v => v.lang.startsWith(language));

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans p-6 overflow-x-hidden">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/40 p-6 backdrop-blur-xl">
          <div className="absolute top-0 right-0 p-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-500/10 px-2.5 py-0.5 text-xs font-medium text-violet-400 border border-violet-500/20">
              <svg className="h-2 w-2 fill-violet-400" viewBox="0 0 8 8"><circle cx="4" cy="4" r="3" /></svg>
              Sovereign Sovereign-Hub v2.0
            </span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight bg-gradient-to-r from-violet-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
            Sovereign Vocal Scriptorium
          </h1>
          <p className="mt-2 text-slate-400 text-sm max-w-2xl">
            Sovereign voice architect. Instantly translate printed text into synthesized vibrations across bilingual paths.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-1 rounded-2xl border border-slate-800 bg-slate-900/50 p-6 space-y-6 backdrop-blur-md">
            <div>
              <label className="block text-xs font-medium text-slate-400 uppercase tracking-widest mb-3">Language Orbit</label>
              <div className="grid grid-cols-2 gap-2 bg-slate-950/60 p-1.5 rounded-xl border border-slate-800">
                <button
                  onClick={() => setLanguage('en')}
                  className={'py-1.5 text-xs font-semibold rounded-lg transition-all ' + (language === 'en' ? 'bg-violet-600 text-white shadow-lg' : 'text-slate-400 hover:text-slate-200')}
                >
                  English (EN)
                </button>
                <button
                  onClick={() => setLanguage('id')}
                  className={'py-1.5 text-xs font-semibold rounded-lg transition-all ' + (language === 'id' ? 'bg-cyan-600 text-white shadow-lg' : 'text-slate-400 hover:text-slate-200')}
                >
                  Indonesian (ID)
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-widest font-mono">Acoustic Architect</h3>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Speaker Accent</label>
                <select
                  value={voiceName}
                  onChange={(e) => setVoiceName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none"
                >
                  {filteredVoices.map(v => (
                    <option key={v.name} value={v.name}>{v.name} ({v.lang})</option>
                  ))}
                  {filteredVoices.length === 0 && (
                    <option value="">System Standard</option>
                  )}
                </select>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1 font-mono">
                  <span className="text-slate-400">Tempo / Speed</span>
                  <span className="text-violet-400">{rate}x</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="2"
                  step="0.1"
                  value={rate}
                  onChange={(e) => setRate(parseFloat(e.target.value))}
                  className="w-full accent-violet-500 h-1 bg-slate-800 rounded"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1 font-mono">
                  <span className="text-slate-400">Pitch Accent</span>
                  <span className="text-cyan-400">{pitch}x</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="1.5"
                  step="0.1"
                  value={pitch}
                  onChange={(e) => setPitch(parseFloat(e.target.value))}
                  className="w-full accent-cyan-500 h-1 bg-slate-800 rounded"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1 font-mono">
                  <span className="text-slate-400">Volume</span>
                  <span className="text-pink-400">{Math.round(volume * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={volume}
                  onChange={(e) => setVolume(parseFloat(e.target.value))}
                  className="w-full accent-pink-500 h-1 bg-slate-800 rounded"
                />
              </div>
            </div>
          </div>

          <div className="md:col-span-2 space-y-6">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 backdrop-blur-md space-y-4">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="font-semibold text-slate-400 uppercase tracking-widest">Sovereign Directives</span>
                <span className="text-slate-500">Presets</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => selectPreset('Establish your digital residence. Build your app estate.', 'en')}
                  className="text-left p-3 rounded-xl bg-slate-950 hover:bg-violet-950/20 hover:border-violet-500/20 border border-slate-800 text-xs text-slate-300 transition-all cursor-pointer"
                >
                  <p className="font-semibold text-violet-400 mb-0.5">English Anthem</p>
                  <p className="truncate text-[10px] text-slate-400">"Establish your digital residence..."</p>
                </button>
                <button
                  type="button"
                  onClick={() => selectPreset('Kedaulatan digital adalah kebebasan mutlak bagi setiap jiwa.', 'id')}
                  className="text-left p-3 rounded-xl bg-slate-950 hover:bg-cyan-950/20 hover:border-cyan-500/20 border border-slate-800 text-xs text-slate-300 transition-all cursor-pointer"
                >
                  <p className="font-semibold text-cyan-400 mb-0.5">Kebangsaan Indonesia</p>
                  <p className="truncate text-[10px] text-slate-400">"Kedaulatan digital..."</p>
                </button>
              </div>

              <div>
                <label className="block text-xs text-slate-400 uppercase tracking-widest mb-2 font-mono">Scripture Input</label>
                <textarea
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Enter script to synthesize..."
                  rows="4"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-xs md:text-sm text-slate-200 focus:outline-none focus:border-violet-500 font-mono transition-all resize-none"
                />
              </div>

              <div className="bg-slate-950 border border-slate-800/80 rounded-xl p-4 flex flex-col items-center justify-center space-y-2">
                <div className="flex justify-between w-full text-[10px] text-slate-400 font-mono">
                  <span>VOX WAVE AMPLIFIER</span>
                  <span className={isSpeaking ? 'text-violet-400' : 'text-slate-600'}>
                    {isSpeaking ? 'TRANSMITTING VIBRATIONS' : 'VIBRATIONAL STANDBY'}
                  </span>
                </div>
                <canvas ref={canvasRef} height="60" className="w-full h-[60px] bg-slate-950/40 rounded border border-slate-900" />
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={handleSpeak}
                  className={'flex-1 py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-wider transition-all shadow-md flex items-center justify-center space-x-2 cursor-pointer ' + (isSpeaking ? 'bg-rose-600 hover:bg-rose-500 text-white' : 'bg-gradient-to-r from-violet-600 to-pink-600 hover:from-violet-500 hover:to-pink-500 text-white')}
                >
                  {isSpeaking ? 'Halt Vibrations' : 'Manifest Speech'}
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 backdrop-blur-md">
              <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-4 font-mono">Vibrational Chronology</h3>
              <div className="space-y-3 max-h-[140px] overflow-y-auto pr-2">
                {speechLog.map(log => (
                  <div key={log.id} className="p-3 bg-slate-950/60 rounded-xl border border-slate-900 flex items-start justify-between">
                    <div className="space-y-1">
                      <p className="text-xs font-mono text-slate-300">{log.text}</p>
                      <div className="flex items-center space-x-2 text-[10px] text-slate-500">
                        <span className="font-semibold uppercase px-1 py-0.5 rounded bg-slate-900 border border-slate-800 text-[8px] text-indigo-400">
                          {log.lang.toUpperCase()}
                        </span>
                        <span>Accent: {log.voice}</span>
                      </div>
                    </div>
                    <span className="text-[9px] font-mono text-slate-600">{log.timestamp}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
`
  },
  {
    id: "web-estate-ledger",
    appName: "Sovereign Asset & Node Ledger",
    description: "An interactive full-featured digital residence estate planner visualizing real-time container nodes, virtual yields, staking, and budget transaction schedules.",
    code: `import React, { useState } from 'react';

export default function App() {
  const [nodes, setNodes] = useState([
    { id: 'tokyo-node', name: 'Tokyo Core Node - V2.0', speed: '3.1 GHz', throughput: 85, cost: 24, yield: 185 },
    { id: 'sing-anchor', name: 'Singapore Sovereign Anchor', speed: '4.2 GHz', throughput: 92, cost: 42, yield: 340 },
    { id: 'us-west-estate', name: 'Oregon Digital-Estate Server', speed: '2.8 GHz', throughput: 45, cost: 18, yield: 95 }
  ]);
  const [transactions, setTransactions] = useState([
    { id: 't1', desc: 'Japanese Webnode Anchor Activation', type: 'expense', amount: 24, date: '2026-06-06' },
    { id: 't2', desc: 'Indonesian Web App Estate Yield', type: 'revenue', amount: 185, date: '2026-06-06' },
    { id: 't3', desc: 'Cloud Run Sovereign Core Staking Refilling', type: 'revenue', amount: 340, date: '2026-06-05' }
  ]);
  const [newNodeName, setNewNodeName] = useState('');
  const [newNodeCost, setNewNodeCost] = useState('15');
  const [newNodeYield, setNewNodeYield] = useState('80');

  const addNode = (e) => {
    e.preventDefault();
    if (!newNodeName.trim()) return;
    const item = {
      id: "node-" + Date.now(),
      name: newNodeName,
      speed: '3.6 GHz',
      throughput: Math.floor(Math.random() * 40) + 60,
      cost: parseFloat(newNodeCost) || 12,
      yield: parseFloat(newNodeYield) || 45
    };
    setNodes([...nodes, item]);
    setTransactions([
      {
        id: "tx-" + Date.now(),
        desc: "Activated Web-Estate Node: " + item.name,
        type: 'expense',
        amount: item.cost,
        date: new Date().toISOString().split('T')[0]
      },
      ...transactions
    ]);
    setNewNodeName('');
  };

  const deleteNode = (id, name, cost) => {
    setNodes(nodes.filter(n => n.id !== id));
    setTransactions([
      {
        id: "tx-" + Date.now(),
        desc: "Liquidated Web-Estate Node: " + name,
        type: 'revenue',
        amount: cost * 0.5,
        date: new Date().toISOString().split('T')[0]
      },
      ...transactions
    ]);
  };

  const totalCost = nodes.reduce((sum, n) => sum + n.cost, 0);
  const totalYield = nodes.reduce((sum, n) => sum + n.yield, 0);
  const netSovereignBalance = totalYield - totalCost;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 font-sans">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 to-indigo-950/40 p-6 backdrop-blur-md flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-400 to-indigo-400">
              Sovereign Asset & Node Ledger
            </h1>
            <p className="text-xs text-slate-400 mt-1 max-w-xl">
              Monitor compute resources, calculate app estate net earnings, and secure digital-web-estate ledgers on a unified, sovereign plane.
            </p>
          </div>
          <div className="flex bg-slate-950/90 border border-slate-800/80 p-3 rounded-xl divide-x divide-slate-800">
            <div className="px-4 text-center">
              <span className="block text-[9px] text-slate-500 uppercase font-mono">ESTATE VALUE</span>
              <span className="text-md font-bold text-emerald-400 font-mono">+{"$"}{totalYield}/mo</span>
            </div>
            <div className="px-4 text-center">
              <span className="block text-[9px] text-slate-500 uppercase font-mono">NET REVENUE</span>
              <span className="text-md font-bold text-cyan-400 font-mono">+{"$"}{netSovereignBalance}/mo</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-6">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/30 p-6 backdrop-blur-md space-y-4">
              <div className="flex justify-between items-center text-xs">
                <span className="font-semibold text-slate-400 uppercase tracking-widest font-mono">SOVEREIGN GRAPH PROFILE</span>
                <span className="text-slate-500 text-[10px]">Real-time Performance & Cost Weights</span>
              </div>
              <div className="bg-slate-950 rounded-xl p-4 border border-slate-900 flex items-center justify-center relative overflow-hidden">
                <svg className="w-full h-[180px]" viewBox="0 0 500 150">
                  <line x1="0" y1="30" x2="500" y2="30" stroke="#1e293b" strokeDasharray="3" />
                  <line x1="0" y1="75" x2="500" y2="75" stroke="#1e293b" strokeDasharray="3" />
                  <line x1="0" y1="120" x2="500" y2="120" stroke="#1e293b" strokeDasharray="3" />
                  
                  <path
                    d={'M 0,110 L ' + nodes.map((n, i) => (100 + i * 140) + ',' + (140 - n.throughput * 1.1)).join(' L ') + ' L 500,130'}
                    fill="none"
                    stroke="url(#gradient-emerald)"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  <path
                    d={'M 0,110 L ' + nodes.map((n, i) => (100 + i * 140) + ',' + (140 - n.throughput * 1.1)).join(' L ') + ' L 500,130 L 500,150 L 0,150 Z'}
                    fill="url(#area-gradient-cyan)"
                  />

                  {nodes.map((n, i) => (
                    <g key={n.id}>
                      <circle cx={100 + i * 140} cy={140 - (n.throughput * 1.1)} r="7" className="fill-slate-950 stroke-emerald-400" strokeWidth="2.5" />
                      <text x={100 + i * 140} y={140 - (n.throughput * 1.1) - 15} textAnchor="middle" className="fill-slate-300 font-mono" fontSize="10">
                        {n.throughput}%
                      </text>
                    </g>
                  ))}

                  <defs>
                    <linearGradient id="gradient-emerald" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#34d399" />
                      <stop offset="100%" stopColor="#06b6d4" />
                    </linearGradient>
                    <linearGradient id="area-gradient-cyan" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-widest pl-2 font-mono">Webnodes in Orbit</h3>
              {nodes.map(n => (
                <div key={n.id} className="p-4 bg-slate-900/40 hover:bg-slate-900/70 rounded-xl border border-slate-800 flex items-center justify-between transition-all">
                  <div className="space-y-1">
                    <span className="font-semibold text-slate-100 flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                      {n.name}
                    </span>
                    <div className="flex gap-4 text-xs text-slate-400 font-mono">
                      <span>Rent Index: <span className="text-rose-400">{"$"}{n.cost}/mo</span></span>
                      <span>Yield Index: <span className="text-emerald-400">{"$"}{n.yield}/mo</span></span>
                      <span>Compute: {n.speed}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => deleteNode(n.id, n.name, n.cost)}
                    className="p-2 border border-slate-800 hover:border-slate-700 bg-slate-800 rounded text-slate-400 hover:text-rose-400 transition-all text-xs"
                  >
                    Halt Node
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 backdrop-blur-md">
              <h3 className="text-xs font-semibold text-cyan-400 uppercase tracking-widest mb-4 font-mono">Provision Webnode</h3>
              <form onSubmit={addNode} className="space-y-4">
                <div>
                  <label className="block text-[10px] text-slate-400 uppercase font-mono mb-1">Residence Name:</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Jakarta Core App"
                    value={newNodeName}
                    onChange={(e) => setNewNodeName(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-100"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] text-slate-400 uppercase font-mono mb-1">Rent:</label>
                    <input
                      type="number"
                      value={newNodeCost}
                      onChange={(e) => setNewNodeCost(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded px-2 py-1 text-xs text-slate-100 font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-400 uppercase font-mono mb-1">Yield:</label>
                    <input
                      type="number"
                      value={newNodeYield}
                      onChange={(e) => setNewNodeYield(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded px-2 py-1 text-xs text-slate-100 font-mono"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full py-2 bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white text-xs font-bold rounded cursor-pointer uppercase font-mono tracking-widest"
                >
                  Anchor Webnode Index
                </button>
              </form>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 backdrop-blur-md">
              <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-4 font-mono">Unified Ledger</h3>
              <div className="space-y-3 max-h-[170px] overflow-y-auto pr-2">
                {transactions.map(tx => (
                  <div key={tx.id} className="p-2 bg-slate-950/70 border border-slate-930 rounded-lg flex items-center justify-between text-xs">
                    <div>
                      <p className="font-semibold text-[11px] font-mono text-slate-200">{tx.desc}</p>
                      <p className="text-[9px] text-slate-500 font-mono">{tx.date}</p>
                    </div>
                    <span className={'font-mono font-bold ' + (tx.type === 'expense' ? 'text-rose-400' : 'text-emerald-400')}>
                      {tx.type === 'expense' ? '-' : '+'}{"$"}{tx.amount}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
`
  },
  {
    id: "elysian-translator",
    appName: "Elysian Tenggara Wise-Scribe",
    description: "An intensive Bahasa Indonesia translation and proverbs tool integrated with dynamic flashcards and a simulated focus frequency synth (Web Audio API).",
    code: `import React, { useState, useEffect } from 'react';

const WISDOM_PRESETS = [
  { en: 'Unity in Diversity', id: 'Bhinneka Tunggal Ika', desc: 'Indonesian philosophy. Different pathways, single heart.' },
  { en: 'Mutual Cooperation', id: 'Gotong Royong', desc: 'Collaborative development towards building integrated estates.' },
  { en: 'Selfish gains lead to vanity', id: 'Mementingkan Diri Berujung Sia-sia', desc: 'Sovereign actions should align with communal well-being.' }
];

export default function App() {
  const [wisdomIndex, setWisdomIndex] = useState(0);
  const [currentIdiom, setCurrentIdiom] = useState('Gotong Royong');
  const [flashCardFlipped, setFlashCardFlipped] = useState(false);
  const [synthActive, setSynthActive] = useState(false);
  const [audioCtx, setAudioCtx] = useState(null);
  const [oscillator, setOscillator] = useState(null);

  const toggleSynth = () => {
    if (synthActive) {
      if (oscillator) {
        oscillator.stop();
        oscillator.disconnect();
      }
      setSynthActive(false);
      return;
    }
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      const ctx = new Ctx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(432, ctx.currentTime);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      setAudioCtx(ctx);
      setOscillator(osc);
      setSynthActive(true);
    } catch(e) {
      console.error(e);
    }
  };

  useEffect(() => {
    return () => {
      if (oscillator) {
        oscillator.stop();
        oscillator.disconnect();
      }
    };
  }, [oscillator]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 font-sans">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 backdrop-blur-md text-center max-w-2xl mx-auto">
          <span className="text-[10px] text-indigo-400 font-mono tracking-widest uppercase">SOVEREIGN WISDOM MANIFESTO</span>
          <h1 className="text-2xl md:text-3xl font-extrabold mt-1 tracking-tight text-slate-100">
            Elysian Tenggara Wise-Scribe
          </h1>
          <p className="text-xs text-slate-400 mt-2">
            Southeast Asian wisdom utilizing focus frequency chords and interactive validation cards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 space-y-4 backdrop-blur-md">
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-widest font-mono">Scripture Scribe Presets</h3>
            <div className="space-y-2">
              {WISDOM_PRESETS.map((preset, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setWisdomIndex(index);
                    setCurrentIdiom(preset.id);
                    setFlashCardFlipped(false);
                  }}
                  className={'w-full text-left p-3 rounded-xl border transition-all text-xs flex justify-between items-center cursor-pointer ' + (wisdomIndex === index ? 'bg-indigo-950/40 border-indigo-500 text-indigo-200' : 'bg-slate-950 border-slate-800 text-slate-300')}
                >
                  <div>
                    <p className="font-bold">{preset.id}</p>
                    <p className="text-[10px] text-slate-400 italic">"{preset.en}"</p>
                  </div>
                  <span className="text-[9px] font-mono font-semibold bg-slate-900 px-2 py-0.5 rounded text-indigo-400">SELECT</span>
                </button>
              ))}
            </div>

            <div className="p-4 bg-slate-950 rounded-xl border border-slate-900 text-center space-y-3">
              <div className="flex justify-between text-[10px] font-mono text-slate-400">
                <span>CONCENTRATION FREQUENCY</span>
                <span>{synthActive ? '432 HZ ACTIVE' : 'RESONANCE OFF'}</span>
              </div>
              <button
                onClick={toggleSynth}
                className={'w-full py-2 px-4 rounded-lg text-xs font-bold transition-all uppercase tracking-wider cursor-pointer ' + (synthActive ? 'bg-rose-600 text-white' : 'bg-indigo-600 text-white')}
              >
                {synthActive ? 'Suppress Focus' : 'Activate Focus Drone (432Hz)'}
              </button>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-widest pl-2 font-mono">Scribe Study Card</h3>
            <div 
              onClick={() => setFlashCardFlipped(!flashCardFlipped)}
              className="w-full h-[220px] bg-gradient-to-br from-indigo-950/20 to-slate-900 border border-slate-800 rounded-2xl cursor-pointer p-6 flex flex-col items-center justify-center text-center select-none hover:border-indigo-500/50 transition-all animate-fade-in"
            >
              {!flashCardFlipped ? (
                <div className="space-y-3">
                  <span className="text-[10px] font-mono px-2.5 py-0.5 rounded bg-indigo-950 border border-indigo-800 text-indigo-400 uppercase tracking-widest">
                    Bahasa Indonesia
                  </span>
                  <h2 className="text-2xl font-bold tracking-tight text-white">{currentIdiom}</h2>
                  <p className="text-xs text-slate-500 font-mono">Click card to reveal translation</p>
                </div>
              ) : (
                <div className="space-y-3">
                  <span className="text-[10px] font-mono px-2.5 py-0.5 rounded bg-emerald-950 border border-emerald-800 text-emerald-400 uppercase tracking-widest">
                    English Literal Scriptorium
                  </span>
                  <h2 className="text-xl font-semibold text-emerald-300">"{WISDOM_PRESETS[wisdomIndex].en}"</h2>
                  <p className="text-slate-400 text-xs max-w-sm mx-auto">{WISDOM_PRESETS[wisdomIndex].desc}</p>
                  <p className="text-[10px] text-slate-500 font-mono font-mono">Click card to flip back</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
`
  }
];
