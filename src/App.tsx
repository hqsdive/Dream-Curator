import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  Layers, 
  Palette, 
  ChevronRight, 
  ArrowRight, 
  Plus, 
  Search, 
  Archive, 
  Zap,
  Eye,
  History,
  Grid,
  Scan
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// --- Utility ---
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Components ---

const Section = ({ children, className, id }: { children: React.ReactNode; className?: string; id?: string }) => (
  <section id={id} className={cn("py-24 px-6 md:px-12 lg:px-24", className)}>
    {children}
  </section>
);

const FadeIn = ({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    className={className}
  >
    {children}
  </motion.div>
);

const MuseumLabel = ({ title, subtitle, className }: { title: string; subtitle?: string; className?: string }) => (
  <div className={cn("border-l border-white/20 pl-4 py-1", className)}>
    <div className="text-[10px] uppercase tracking-[0.3em] text-white/40 mb-1">{title}</div>
    {subtitle && <div className="text-xs font-serif italic text-white/60">{subtitle}</div>}
  </div>
);

// --- Sub-components for Interfaces ---

const EMOTION_OPTIONS = ['Melancholy', 'Awe', 'Serenity', 'Tension', 'Nostalgia', 'Wonder'];

const DreamCaptureInterface = () => {
  const [title, setTitle] = useState('');
  const [selectedEmotions, setSelectedEmotions] = useState<string[]>([]);
  const [fragmentPlot, setFragmentPlot] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const toggleEmotion = (emotion: string) => {
    setSelectedEmotions(prev =>
      prev.includes(emotion) ? prev.filter(e => e !== emotion) : [...prev, emotion]
    );
  };

  const handleSubmit = () => {
    if (title.trim() || fragmentPlot.trim() || selectedEmotions.length > 0) {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 2000);
    }
  };

  return (
    <div className="w-full max-w-lg bg-[#111] border border-white/10 rounded-xl overflow-hidden shadow-2xl backdrop-blur-md relative group/capture">
      <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent pointer-events-none" />
      <div className="p-10 space-y-10 relative z-10">
        <div className="flex justify-between items-center">
          <div className="text-[10px] uppercase tracking-[0.4em] text-white/20">Memory Entry // 001</div>
          <div className="w-2 h-2 rounded-full bg-white/20 group-hover/capture:bg-white/60 transition-colors" />
        </div>

        <div className="space-y-3">
          <label className="text-[10px] uppercase tracking-[0.2em] text-white/40 block">Dream Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="The Neon Cathedral"
            className="w-full bg-transparent border-b border-white/10 pb-3 text-2xl font-serif italic outline-none focus:border-white/40 transition-all placeholder:text-white/5"
          />
        </div>

        <div className="grid grid-cols-2 gap-10">
          <div className="space-y-3">
            <label className="text-[10px] uppercase tracking-[0.2em] text-white/40 block">Emotion</label>
            <div className="flex flex-wrap gap-2">
              {EMOTION_OPTIONS.map(emotion => (
                <button
                  key={emotion}
                  onClick={() => toggleEmotion(emotion)}
                  className={`px-3 py-1 rounded-full text-[10px] transition-all cursor-pointer ${
                    selectedEmotions.includes(emotion)
                      ? 'bg-white text-black border border-white'
                      : 'bg-white/5 border border-white/10 text-white/60 hover:bg-white/10'
                  }`}
                >
                  {emotion}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-3">
            <label className="text-[10px] uppercase tracking-[0.2em] text-white/40 block">Aesthetic Motif</label>
            <div className="text-xs font-serif italic text-white/60 pt-1">Surrealism, Noir</div>
          </div>
        </div>

        <div className="space-y-3">
          <label className="text-[10px] uppercase tracking-[0.2em] text-white/40 block">Fragment Plot</label>
          <textarea
            value={fragmentPlot}
            onChange={(e) => setFragmentPlot(e.target.value)}
            placeholder="A cathedral made of light standing in a desert of black glass."
            className="w-full bg-transparent border-b border-white/10 pb-3 text-sm italic outline-none focus:border-white/40 transition-all placeholder:text-white/5 resize-none h-24 leading-relaxed"
          />
        </div>

        <div className="pt-6 flex justify-between items-center">
          <div className="text-[8px] uppercase tracking-widest text-white/10 italic">
            {submitted ? '✓ Fragment Preserved' : 'Subconscious sync active'}
          </div>
          <button
            onClick={handleSubmit}
            className="px-8 py-3 bg-white text-black text-[10px] font-bold tracking-[0.2em] uppercase rounded-full hover:bg-white/90 transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)]"
          >
            PRESERVE FRAGMENT
          </button>
        </div>
      </div>
    </div>
  );
};

const NarrativeBoardInterface = () => {
  const [actionFeedback, setActionFeedback] = useState('');

  const handleAction = (action: string) => {
    setActionFeedback(action);
    setTimeout(() => setActionFeedback(''), 2000);
  };

  return (
    <div className="w-full max-w-4xl bg-[#111] border border-white/10 rounded-xl overflow-hidden shadow-2xl flex flex-col md:flex-row group/board relative">
      <div className="absolute top-4 right-4 z-20 flex gap-2">
        <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
        <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
        <div className="w-1.5 h-1.5 rounded-full bg-white/10" />
      </div>

      <div className="w-full md:w-2/3 min-h-[400px] md:min-h-[500px] relative overflow-hidden bg-gradient-to-br from-[#1a1a1a] to-[#0d0d0d] flex flex-col justify-end p-10">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1514467950401-678a0d21d946?q=80&w=2340&auto=format&fit=crop')] bg-cover bg-center opacity-30 group-hover/board:scale-105 transition-transform duration-1000" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-64 h-64 rounded-full bg-white/[0.02] blur-[100px] animate-pulse" />
        </div>

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <span className="px-2 py-0.5 border border-white/20 text-[8px] uppercase tracking-widest text-white/40 rounded">Draft Mode</span>
            <span className="text-[8px] uppercase tracking-widest text-white/20">Synced 2m ago</span>
          </div>
          <h3 className="text-4xl font-serif italic text-white/90 leading-tight">The Neon Cathedral</h3>
          <p className="text-[10px] tracking-[0.3em] text-white/30 mt-3 uppercase">Subconscious Visual Archive // v1.0.4</p>
        </div>
      </div>

      <div className="w-full md:w-1/3 p-10 border-l border-white/10 bg-[#0d0d0d] flex flex-col justify-between min-h-[400px]">
        <div className="space-y-10">
          <div className="space-y-6">
            <h4 className="text-[10px] uppercase tracking-[0.3em] text-white/20 flex items-center gap-2">
              <div className="w-1 h-1 bg-white/40 rounded-full" /> Narrative Vectors
            </h4>
            <ul className="space-y-5">
              <li className="group/item">
                <p className="text-xs text-white/60 leading-relaxed italic border-l border-white/10 pl-4 group-hover/item:border-white/40 transition-colors">
                  Exploration of spiritual solitude in a digital age.
                </p>
              </li>
              <li className="group/item">
                <p className="text-xs text-white/60 leading-relaxed italic border-l border-white/10 pl-4 group-hover/item:border-white/40 transition-colors">
                  Contrast between organic shadows and synthetic light.
                </p>
              </li>
              <li className="group/item">
                <p className="text-xs text-white/60 leading-relaxed italic border-l border-white/10 pl-4 group-hover/item:border-white/40 transition-colors">
                  The silence of a frozen technological wasteland.
                </p>
              </li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-[10px] uppercase tracking-[0.3em] text-white/20 flex items-center gap-2">
              <div className="w-1 h-1 bg-white/40 rounded-full" /> System Actions
            </h4>
            <div className="space-y-3">
              <button
                onClick={() => handleAction('archived')}
                className="w-full py-3 px-4 border border-white/10 rounded-lg text-[10px] tracking-[0.2em] text-white/50 hover:bg-white/5 hover:text-white transition-all text-left flex justify-between items-center group/btn"
              >
                {actionFeedback === 'archived' ? '✓ ARCHIVED' : 'ARCHIVE TO EXHIBITION'} <Archive size={14} className="opacity-40 group-hover/btn:opacity-100 transition-opacity" />
              </button>
              <button
                onClick={() => handleAction('related')}
                className="w-full py-3 px-4 border border-white/10 rounded-lg text-[10px] tracking-[0.2em] text-white/50 hover:bg-white/5 hover:text-white transition-all text-left flex justify-between items-center group/btn"
              >
                {actionFeedback === 'related' ? '✓ 3 FRAGMENTS FOUND' : 'RELATED FRAGMENTS'} <History size={14} className="opacity-40 group-hover/btn:opacity-100 transition-opacity" />
              </button>
              <button
                onClick={() => handleAction('mixed')}
                className="w-full py-3 px-4 bg-white text-black rounded-lg text-[10px] tracking-[0.2em] font-bold hover:bg-white/90 transition-all text-left flex justify-between items-center group/btn shadow-[0_0_20px_rgba(255,255,255,0.05)]"
              >
                {actionFeedback === 'mixed' ? '✓ NEW MOTIF CREATED' : 'MIX INTO NEW MOTIF'} <Zap size={14} />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-10">
          <div className="h-px bg-white/5 w-full mb-4" />
          <div className="flex justify-between items-center">
            <div className="text-[8px] uppercase tracking-widest text-white/10">ID: DC-8821</div>
            <div className="text-[8px] uppercase tracking-widest text-white/10">04.22.2026</div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ExhibitionInterface = () => {
  const [selectedEntry, setSelectedEntry] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const entries = [
    { id: 'digital-melancholy', title: 'Digital Melancholy', subtitle: 'Theme Cluster', grid: 'col-span-4 row-span-4' },
    { id: 'last-sunset', title: 'The Last Sunset of Earth', subtitle: 'Featured Motif', grid: 'col-span-5 row-span-3' },
    { id: 'cyber-ancientism', title: 'Cyber-Ancientism', subtitle: 'Recent Draft', grid: 'col-span-3 row-span-4' },
    { id: 'neon-frozen', title: 'Neon Cathedral x Frozen Ocean', subtitle: 'Combination Suggestion', grid: 'col-span-5 row-span-3' },
  ];

  const filteredEntries = searchQuery
    ? entries.filter(e => e.title.toLowerCase().includes(searchQuery.toLowerCase()))
    : entries;

  return (
    <div className="w-full max-w-5xl h-[500px] bg-[#0d0d0d] border border-white/10 rounded-xl overflow-hidden shadow-2xl relative">
      <div className="absolute top-8 left-8 z-10">
        <h3 className="text-xl font-serif italic text-white/80">Personal Archives</h3>
        <p className="text-[10px] tracking-widest text-white/30 uppercase mt-1">
          {filteredEntries.length} Motifs {searchQuery && `(filtered)`}
        </p>
      </div>

      <div className="absolute inset-0 grid grid-cols-12 grid-rows-6 p-12 gap-4">
        {searchQuery && filteredEntries.length === 0 && (
          <div className="col-span-12 row-span-6 flex items-center justify-center">
            <p className="text-white/30 text-sm italic">No motifs match "{searchQuery}"</p>
          </div>
        )}
        {!searchQuery && filteredEntries.map((entry) => (
          <div
            key={entry.id}
            onClick={() => setSelectedEntry(entry.id === selectedEntry ? null : entry.id)}
            className={`${entry.grid} bg-white/5 border border-white/10 rounded-lg p-6 flex flex-col justify-end hover:bg-white/10 transition-all group cursor-pointer relative overflow-hidden ${
              entry.id === selectedEntry ? 'border-white/40 bg-white/10' : ''
            }`}
          >
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1464802686167-b939a6910659?q=80&w=2333&auto=format&fit=crop')] bg-cover bg-center opacity-10 group-hover:scale-110 transition-transform duration-700" />
            <div className="relative z-10">
              <MuseumLabel title={entry.subtitle} subtitle={entry.title} />
            </div>
          </div>
        ))}
        {searchQuery && filteredEntries.map((entry) => (
          <div
            key={entry.id}
            onClick={() => setSelectedEntry(entry.id === selectedEntry ? null : entry.id)}
            className={`col-span-4 row-span-3 bg-white/5 border border-white/10 rounded-lg p-6 flex flex-col justify-end hover:bg-white/10 transition-all group cursor-pointer relative overflow-hidden ${
              entry.id === selectedEntry ? 'border-white/40 bg-white/10' : ''
            }`}
          >
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1464802686167-b939a6910659?q=80&w=2333&auto=format&fit=crop')] bg-cover bg-center opacity-10 group-hover:scale-110 transition-transform duration-700" />
            <div className="relative z-10">
              <MuseumLabel title={entry.subtitle} subtitle={entry.title} />
            </div>
          </div>
        ))}
        <div className="col-span-3 row-span-2 bg-white/5 border border-white/10 rounded-lg p-4 flex items-center justify-center hover:bg-white/10 transition-all group cursor-pointer border-dashed">
          <div className="text-center">
            <Plus size={24} className="text-white/10 group-hover:text-white/40 transition-all mx-auto mb-2" />
            <div className="text-[8px] uppercase tracking-widest text-white/20">Add Entry</div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 right-8 flex gap-4">
        <div className="px-4 py-2 rounded-full border border-white/10 bg-black/40 backdrop-blur-md flex items-center gap-2">
          <Search size={14} className="text-white/40" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search subconscious..."
            className="bg-transparent border-none text-[10px] outline-none text-white/60 w-32"
          />
        </div>
      </div>
    </div>
  );
};

// --- Main App Component ---

export default function App() {
  // Add mouse tracking script
  React.useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const el = document.getElementById('cursor-blur');
      if (el) {
        el.style.left = `${e.clientX}px`;
        el.style.top = `${e.clientY}px`;
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-white selection:text-black overflow-x-hidden relative">
      {/* Noise Texture Overlay */}
      <div className="fixed inset-0 pointer-events-none z-[100] opacity-[0.03] mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-500/5 blur-[150px] rounded-full" />
        <div className="absolute top-[30%] right-[10%] w-[30%] h-[30%] bg-white/5 blur-[100px] rounded-full" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-8 py-6 flex justify-between items-center backdrop-blur-sm border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full border border-white/40 flex items-center justify-center">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
          </div>
          <span className="text-sm font-serif tracking-widest uppercase text-white/80">Dream Curator</span>
        </div>
        <div className="hidden md:flex gap-8 items-center">
          <a href="#interfaces" className="text-[10px] uppercase tracking-[0.2em] text-white/40 hover:text-white transition-colors">Exhibition</a>
          <a href="#process" className="text-[10px] uppercase tracking-[0.2em] text-white/40 hover:text-white transition-colors">Process</a>
          <button className="px-4 py-1.5 border border-white/20 rounded-full text-[10px] uppercase tracking-[0.2em] text-white/60 hover:bg-white hover:text-black transition-all">
            Access Engine
          </button>
        </div>
      </nav>

      <main className="relative z-10">
        {/* 1. Hero Section */}
        <Section className="min-h-screen flex flex-col justify-center pt-32 pb-16 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-12">
              <FadeIn>
                <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-[10px] uppercase tracking-[0.3em] text-white/50">
                  <div className="w-1 h-1 bg-white/40 rounded-full animate-pulse" />
                  <span>Subconscious Curation Engine // v1.0</span>
                </div>
              </FadeIn>
              <FadeIn delay={0.1}>
                <h1 className="text-6xl md:text-8xl font-serif italic leading-[1.1] text-white/95">
                  Curate your <br />
                  <span className="text-white">subconscious</span> <br />
                  into creative <br />
                  <span className="font-sans not-italic font-light text-white/40">motifs.</span>
                </h1>
              </FadeIn>
              <FadeIn delay={0.2}>
                <p className="text-xl text-white/30 max-w-md leading-relaxed font-light italic">
                  A sanctuary for narrative creators. Capture the fleeting fragments of your dreams and translate them into curated visual archives.
                </p>
              </FadeIn>
              <FadeIn delay={0.3}>
                <div className="flex flex-col sm:flex-row gap-6 pt-6">
                  <button className="px-10 py-5 bg-white text-black text-[10px] font-bold tracking-[0.3em] uppercase flex items-center justify-center gap-3 group hover:bg-white/90 transition-all shadow-[0_0_30px_rgba(255,255,255,0.1)]">
                    Explore Exhibition <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button className="px-10 py-5 border border-white/10 text-white/40 text-[10px] font-bold tracking-[0.3em] uppercase hover:bg-white/5 hover:text-white transition-all">
                    Generate from Dream
                  </button>
                </div>
              </FadeIn>
            </div>
            
            <FadeIn delay={0.4} className="relative">
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-r from-white/5 to-transparent blur-3xl opacity-30" />
                <div className="relative aspect-[4/5] md:aspect-[3/4] rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-black/40 overflow-hidden shadow-2xl backdrop-blur-md group-hover:border-white/20 transition-all duration-700">
                  <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?q=80&w=2342&auto=format&fit=crop')] bg-cover bg-center opacity-20 mix-blend-overlay group-hover:scale-110 transition-transform duration-1000" />
                  
                  <div className="absolute inset-0 p-12 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <div className="space-y-2">
                        <div className="h-0.5 w-12 bg-white/40 rounded-full" />
                        <div className="h-0.5 w-8 bg-white/20 rounded-full" />
                      </div>
                      <div className="w-14 h-14 rounded-2xl border border-white/10 flex items-center justify-center bg-black/40 backdrop-blur-md">
                        <Grid size={24} className="text-white/30" />
                      </div>
                    </div>
                    
                    <div className="space-y-8">
                      <div className="space-y-3">
                        <div className="h-px w-16 bg-white/20" />
                        <h2 className="text-4xl font-serif italic text-white/80">The Infinite <br />Archive</h2>
                      </div>
                      <div className="grid grid-cols-3 gap-4">
                        {[1, 2, 3].map((i) => (
                          <div key={i} className="aspect-square rounded-xl border border-white/5 bg-white/5 hover:bg-white/10 transition-all overflow-hidden relative group/item">
                            <div className="absolute inset-0 bg-white/5 opacity-0 group-hover/item:opacity-100 transition-opacity" />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  {/* Floating labels */}
                  <motion.div 
                    animate={{ y: [0, -15, 0] }} 
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-1/3 -right-6 px-5 py-3 bg-black/80 backdrop-blur-2xl border border-white/10 rounded-xl shadow-2xl z-20"
                  >
                    <MuseumLabel title="Status" subtitle="Fragment Preservation..." />
                  </motion.div>

                  <motion.div 
                    animate={{ y: [0, 15, 0] }} 
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="absolute bottom-1/4 -left-6 px-5 py-3 bg-black/80 backdrop-blur-2xl border border-white/10 rounded-xl shadow-2xl z-20"
                  >
                    <MuseumLabel title="Memory Sync" subtitle="42.8% Complete" />
                  </motion.div>
                </div>
              </div>
            </FadeIn>
          </div>
          
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-20 hover:opacity-50 transition-opacity cursor-pointer">
            <div className="text-[8px] uppercase tracking-[0.5em]">Scroll to Enter</div>
            <div className="w-px h-12 bg-gradient-to-b from-white to-transparent" />
          </div>
        </Section>

        {/* 2. Value Proposition */}
        <Section className="bg-[#0a0a0a]/50">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                title: "Capture the dream",
                desc: "Preserve the fleeting atmosphere of your subconscious before it fades into the waking world.",
                icon: <Eye className="text-white/40" size={24} />
              },
              {
                title: "Visual Narrative Board",
                desc: "Automatically translate dream fragments into high-fidelity visual concepts and narrative directions.",
                icon: <Palette className="text-white/40" size={24} />
              },
              {
                title: "Mix & Evolve",
                desc: "Synthesize past motifs into entirely new creative directions, evolving your personal visual language.",
                icon: <Zap className="text-white/40" size={24} />
              }
            ].map((item, idx) => (
              <FadeIn key={idx} delay={idx * 0.1}>
                <div className="p-8 border border-white/5 bg-white/5 rounded-2xl hover:border-white/20 transition-all group">
                  <div className="mb-6">{item.icon}</div>
                  <h3 className="text-xl font-serif italic mb-4 text-white/80">{item.title}</h3>
                  <p className="text-sm text-white/40 leading-relaxed">{item.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </Section>

        {/* 3. Core Interfaces Area */}
        <Section id="interfaces" className="space-y-24">
          <div className="text-center space-y-4 mb-16">
            <FadeIn>
              <h2 className="text-3xl md:text-5xl font-serif italic text-white/90">The Architecture of Dreams</h2>
              <p className="text-white/30 text-sm tracking-widest uppercase">Three Core Modules for the Creative Mind</p>
            </FadeIn>
          </div>

          <div className="space-y-32">
            {/* Interface A */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <FadeIn>
                <div className="space-y-6">
                  <div className="text-[10px] text-white/40 tracking-[0.3em] uppercase">Module 01</div>
                  <h3 className="text-3xl font-serif italic text-white/90">Dream Capture</h3>
                  <p className="text-white/40 leading-relaxed max-w-md">
                    A minimalist, focus-driven interface designed for the quiet moments of the early morning. Record titles, emotions, and style motifs with zero friction.
                  </p>
                  <ul className="space-y-3 pt-4">
                    {['Atmospheric focus', 'Emotion tagging', 'Style synthesis'].map(item => (
                      <li key={item} className="flex items-center gap-3 text-xs text-white/30">
                        <div className="w-1 h-1 rounded-full bg-white/20" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
              <FadeIn delay={0.2}>
                <div className="flex justify-center">
                  <DreamCaptureInterface />
                </div>
              </FadeIn>
            </div>

            {/* Interface B */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="order-2 lg:order-1 flex justify-center">
                <FadeIn delay={0.2}>
                  <NarrativeBoardInterface />
                </FadeIn>
              </div>
              <FadeIn className="order-1 lg:order-2">
                <div className="space-y-6 lg:pl-12">
                  <div className="text-[10px] text-white/40 tracking-[0.3em] uppercase">Module 02</div>
                  <h3 className="text-3xl font-serif italic text-white/90">Generated Narrative Board</h3>
                  <p className="text-white/40 leading-relaxed max-w-md">
                    Our engine translates your text fragments into a cohesive visual board. It suggests narrative directions and aesthetic anchors to kickstart your creative process.
                  </p>
                  <div className="pt-6">
                    <button className="text-[10px] uppercase tracking-[0.2em] text-white/60 flex items-center gap-2 hover:text-white transition-colors">
                      VIEW SAMPLE BOARD <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              </FadeIn>
            </div>

            {/* Interface C */}
            <div className="space-y-12">
              <div className="max-w-2xl mx-auto text-center space-y-6">
                <FadeIn>
                  <div className="text-[10px] text-white/40 tracking-[0.3em] uppercase">Module 03</div>
                  <h3 className="text-3xl font-serif italic text-white/90">Subconscious Exhibition</h3>
                  <p className="text-white/40 leading-relaxed">
                    A spatial archive of your creative motifs. Organized not by date, but by thematic clusters and emotional resonance. Your personal gallery of inspiration.
                  </p>
                </FadeIn>
              </div>
              <FadeIn delay={0.3}>
                <div className="flex justify-center">
                  <ExhibitionInterface />
                </div>
              </FadeIn>
            </div>
          </div>
        </Section>

        {/* 4. Product Logic Flow */}
        <Section id="process" className="bg-white/[0.02] border-y border-white/5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: "01", label: "Capture", desc: "Input dream fragments and emotional anchors." },
              { step: "02", label: "Compile", desc: "Engine translates fragments into visual boards." },
              { step: "03", label: "Curate", desc: "Organize boards into thematic exhibition spaces." },
              { step: "04", label: "Mix", desc: "Combine motifs to generate new creative seeds." }
            ].map((item, idx) => (
              <FadeIn key={idx} delay={idx * 0.1}>
                <div className="relative group">
                  <div className="text-5xl font-serif italic text-white/5 mb-4 group-hover:text-white/10 transition-colors">{item.step}</div>
                  <div className="space-y-2">
                    <h4 className="text-sm tracking-widest uppercase text-white/80">{item.label}</h4>
                    <p className="text-xs text-white/30 leading-relaxed">{item.desc}</p>
                  </div>
                  {idx < 3 && (
                    <div className="hidden lg:block absolute top-1/2 -right-4 translate-y-[-50%]">
                      <ChevronRight size={16} className="text-white/10" />
                    </div>
                  )}
                </div>
              </FadeIn>
            ))}
          </div>
        </Section>

        {/* 5. Why It's Different */}
        <Section>
          <div className="max-w-4xl mx-auto text-center">
            <FadeIn>
              <h2 className="text-3xl font-serif italic text-white/90 mb-16">A different kind of engine.</h2>
            </FadeIn>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 text-left">
              <FadeIn delay={0.1}>
                <div className="space-y-8">
                  <h4 className="text-[10px] uppercase tracking-[0.3em] text-white/20">The Conventional</h4>
                  <ul className="space-y-6">
                    <li className="flex gap-4 items-start grayscale opacity-30">
                      <div className="w-4 h-4 rounded-full border border-white/40 flex-shrink-0 mt-1" />
                      <div className="space-y-1">
                        <p className="text-sm font-medium">Generic Dream Diaries</p>
                        <p className="text-[10px] uppercase tracking-widest">Focus on interpretation, not creation.</p>
                      </div>
                    </li>
                    <li className="flex gap-4 items-start grayscale opacity-30">
                      <div className="w-4 h-4 rounded-full border border-white/40 flex-shrink-0 mt-1" />
                      <div className="space-y-1">
                        <p className="text-sm font-medium">AI Image Generators</p>
                        <p className="text-[10px] uppercase tracking-widest">Focus on outcome, not process.</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </FadeIn>
              <FadeIn delay={0.2}>
                <div className="space-y-8">
                  <h4 className="text-[10px] uppercase tracking-[0.3em] text-white/20">The Curator</h4>
                  <div className="p-8 rounded-2xl border border-white/10 bg-white/5 space-y-6">
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
                      <Zap size={20} className="text-black" />
                    </div>
                    <div className="space-y-2">
                      <p className="text-lg font-serif italic text-white/90">A subconscious curation engine for narrative creators.</p>
                      <p className="text-xs text-white/40 leading-relaxed">
                        We don't just generate images; we cultivate your unique visual vocabulary. We turn the chaos of your dreams into the structured foundation of your next world.
                      </p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </Section>

        {/* 6. Footer / Ending */}
        <Section className="pt-32 pb-16 text-center border-t border-white/5">
          <FadeIn>
            <div className="space-y-12">
              <div className="space-y-4">
                <h2 className="text-4xl md:text-6xl font-serif italic text-white/90">Ready to begin the exhibition?</h2>
                <p className="text-white/30 text-sm italic">Your subconscious is waiting to be curated.</p>
              </div>
              
              <div className="flex flex-col items-center gap-8">
                <button className="px-12 py-5 bg-white text-black font-medium tracking-[0.2em] uppercase text-xs hover:bg-white/90 transition-all shadow-[0_0_30px_rgba(255,255,255,0.1)]">
                  Start curating your subconscious
                </button>
                
                <div className="flex gap-12 text-[10px] uppercase tracking-[0.2em] text-white/20">
                  <a href="#" className="hover:text-white/60 transition-colors">Manifesto</a>
                  <a href="#" className="hover:text-white/60 transition-colors">Privacy</a>
                  <a href="#" className="hover:text-white/60 transition-colors">Contact</a>
                </div>
              </div>

              <div className="pt-24 flex flex-col items-center gap-4">
                <div className="w-px h-16 bg-gradient-to-b from-white/20 to-transparent" />
                <div className="text-[10px] uppercase tracking-[0.5em] text-white/10">Dream Curator © 2026</div>
              </div>
            </div>
          </FadeIn>
        </Section>
      </main>

      {/* Global Cursor Blur Effect */}
      <div className="fixed inset-0 pointer-events-none z-[99] overflow-hidden">
        <div 
          className="absolute w-[800px] h-[800px] rounded-full bg-white/[0.03] blur-[150px] transition-all duration-300 ease-out"
          id="cursor-blur"
          style={{ 
            left: '50%', 
            top: '50%', 
            transform: 'translate(-50%, -50%)' 
          }}
        />
      </div>
    </div>
  );
}
