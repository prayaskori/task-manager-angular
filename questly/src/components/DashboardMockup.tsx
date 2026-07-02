import React, { useRef, useState, useEffect } from 'react';
import {
  PanelLeft,
  ChevronLeft,
  ChevronRight,
  Monitor,
  RotateCw,
  Share,
  Plus,
  Copy,
  Grid,
  Compass,
  Layers,
  ListTodo,
  Sparkles,
  ArrowUpRight,
  ChevronDown,
  FileText,
  HelpCircle
} from 'lucide-react';
import Logo from './Logo';

// ScaledDashboard wrapper that scales the mockup to fit the container width
export const ScaledDashboard: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [height, setHeight] = useState<number | undefined>(undefined);

  useEffect(() => {
    const container = containerRef.current;
    const inner = innerRef.current;
    if (!container || !inner) return;

    const updateScale = () => {
      const containerWidth = container.getBoundingClientRect().width;
      const innerHeight = inner.offsetHeight;
      const calculatedScale = Math.min(containerWidth / 896, 1);
      setScale(calculatedScale);
      setHeight(innerHeight * calculatedScale);
    };

    const resizeObserver = new ResizeObserver(() => {
      updateScale();
    });

    resizeObserver.observe(container);
    resizeObserver.observe(inner);

    // Initial scale calculation
    updateScale();

    return () => {
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{ height: height !== undefined ? `${height}px` : 'auto' }}
      className="w-full relative overflow-hidden"
    >
      <div
        ref={innerRef}
        style={{
          width: '896px',
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
        }}
        className="absolute left-0 top-0"
      >
        {children}
      </div>
    </div>
  );
};

export const DashboardMockup: React.FC = () => {
  // Recent articles list with "Ready to Release" green dots
  const recentArticles = [
    { title: 'Choosing Elder Care Services', date: '2h ago' },
    { title: 'Mobility Aids Buying Guide', date: '5h ago' },
    { title: 'Home Safety Checklist for Seniors', date: '1d ago' },
  ];

  // Subjects for cards
  const subjects = [
    { name: 'Elder Care', articles: '14 articles', score: '94%', color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' },
    { name: 'Mobility', articles: '8 articles', score: '88%', color: 'bg-blue-500/10 text-blue-400 border-blue-500/20' },
    { name: 'Home Safety', articles: '11 articles', score: '91%', color: 'bg-purple-500/10 text-purple-400 border-purple-500/20' },
  ];

  // Drafting inbox data
  const inboxRows = [
    { question: 'What is the average cost of home health care?', volume: '12,400/mo', difficulty: 'Easy', status: 'Drafting' },
    { question: 'How to install grab bars in tile shower?', volume: '8,200/mo', difficulty: 'Medium', status: 'Drafting' },
    { question: 'Best exercises for senior balance & posture', volume: '18,600/mo', difficulty: 'Easy', status: 'Drafting' },
    { question: 'When is elder care tax deductible?', volume: '4,100/mo', difficulty: 'Hard', status: 'Drafting' },
    { question: 'Top rated wheelchair ramps for home steps', volume: '6,300/mo', difficulty: 'Medium', status: 'Drafting' },
  ];

  return (
    <div className="rounded-t-2xl overflow-hidden bg-[#1a1a1c] shadow-[0_-20px_80px_rgba(0,0,0,0.35)] ring-1 ring-white/10 text-left font-sans select-none">
      
      {/* Title Bar / Chrome Header */}
      <div className="bg-[#242427] border-b border-white/5 px-4 py-2.5 flex items-center justify-between">
        {/* Left Side: Traffic lights & navigation */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57] block" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e] block" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#28c840] block" />
          </div>
          <div className="flex items-center gap-2 ml-2">
            <PanelLeft className="w-3.5 h-3.5 text-white/40 hover:text-white/70 cursor-pointer transition-colors" />
            <ChevronLeft className="w-3.5 h-3.5 text-white/40 hover:text-white/70 cursor-pointer transition-colors" />
            <ChevronRight className="w-3.5 h-3.5 text-white/25" />
          </div>
        </div>

        {/* Center: URL Bar */}
        <div className="bg-[#1a1a1c] rounded-md px-6 py-1 text-[10px] text-white/60 flex items-center gap-1.5 justify-center w-72 mx-auto border border-white/[0.03]">
          <Monitor className="w-3 h-3 text-white/40" />
          <span className="tracking-wide">questly.ai</span>
        </div>

        {/* Right Side: Window utilities */}
        <div className="flex items-center gap-3">
          <RotateCw className="w-3.5 h-3.5 text-white/40 hover:text-white/70 cursor-pointer transition-colors" />
          <Share className="w-3.5 h-3.5 text-white/40 hover:text-white/70 cursor-pointer transition-colors" />
          <Plus className="w-3.5 h-3.5 text-white/40 hover:text-white/70 cursor-pointer transition-colors" />
          <Copy className="w-3.5 h-3.5 text-white/40 hover:text-white/70 cursor-pointer transition-colors" />
        </div>
      </div>

      {/* Main Workspace Layout */}
      <div className="flex min-h-[480px]">
        
        {/* Sidebar (22% width -> ~197px) */}
        <div className="w-[197px] shrink-0 border-r border-white/5 bg-[#1e1e21] px-3 py-3.5 flex flex-col justify-between">
          <div>
            {/* Top Logo / Config */}
            <div className="flex items-center justify-between px-1 mb-5">
              <div className="flex items-center gap-2">
                <Logo className="w-4 h-4 text-white/70" />
                <span className="text-[11px] font-semibold text-white/90 tracking-wide uppercase">Questly</span>
              </div>
              <Grid className="w-3.5 h-3.5 text-white/30 hover:text-white/60 cursor-pointer transition-colors" />
            </div>

            {/* Workspace selector */}
            <div className="flex items-center justify-between bg-white/[0.04] hover:bg-white/[0.08] border border-white/5 rounded-lg px-2 py-1.5 mb-5 cursor-pointer transition-all">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-[#e8553f] flex items-center justify-center text-[9px] font-bold text-white">
                  C
                </div>
                <span className="text-[10px] font-medium text-white/80">CareNest</span>
              </div>
              <ChevronDown className="w-3 h-3 text-white/40" />
            </div>

            {/* Nav Items */}
            <div className="space-y-0.5">
              <a href="#" className="flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-white/[0.06] text-[10px] font-medium text-white transition-all">
                <Compass className="w-3.5 h-3.5 text-white/80" />
                <span>Uncover</span>
              </a>
              <a href="#" className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[10px] text-white/60 hover:text-white/90 hover:bg-white/[0.03] transition-all">
                <Layers className="w-3.5 h-3.5 text-white/40" />
                <span>Subjects</span>
              </a>
              <a href="#" className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[10px] text-white/60 hover:text-white/90 hover:bg-white/[0.03] transition-all">
                <ListTodo className="w-3.5 h-3.5 text-white/40" />
                <span>Inbox</span>
              </a>
            </div>

            {/* Recent Articles Section */}
            <div className="mt-6">
              <span className="text-[8px] font-semibold text-white/30 uppercase tracking-widest px-2.5 block mb-2">
                Recent Articles
              </span>
              <div className="space-y-1.5 px-1">
                {recentArticles.map((article, i) => (
                  <div key={i} className="group flex items-center justify-between py-1 cursor-pointer">
                    <div className="flex items-center gap-2 overflow-hidden">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#28c840]/70 shrink-0" title="Ready to Release" />
                      <span className="text-[9px] text-white/60 truncate group-hover:text-white/90 transition-colors">
                        {article.title}
                      </span>
                    </div>
                    <span className="text-[8px] text-white/30 shrink-0 ml-1">{article.date}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Footer help item */}
          <div className="flex items-center gap-2 px-2 py-1.5 hover:bg-white/[0.03] rounded-md cursor-pointer transition-colors text-white/40 hover:text-white/70">
            <HelpCircle className="w-3.5 h-3.5" />
            <span className="text-[9px]">Help & Support</span>
          </div>
        </div>

        {/* Main Content Area (78% width) */}
        <div className="flex-1 bg-[#151517] p-5 flex flex-col justify-between gap-5">
          
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/5 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#e8553f] flex items-center justify-center text-white font-bold text-base shadow-inner">
                C
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="text-sm font-semibold text-white leading-none">CareNest</h3>
                  <span className="text-[8px] font-medium text-emerald-400 bg-emerald-500/10 px-1 py-0.5 rounded uppercase tracking-wider">Active</span>
                </div>
                <span className="text-[10px] text-white/45 block mt-0.5">Workspace for Elderly Care Services</span>
              </div>
            </div>
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white text-[#1a1a1c] hover:bg-white/90 text-[10px] font-medium transition-all shadow-md active:scale-95">
              <Sparkles className="w-3 h-3 text-[#e8553f] fill-[#e8553f]/25" />
              <span>Generate Article</span>
            </button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-4 divide-x divide-white/5 rounded-xl bg-white/[0.02] ring-1 ring-white/5 p-3">
            <div className="px-3 py-1">
              <span className="text-[8px] tracking-wider text-white/35 uppercase font-medium">Released</span>
              <div className="text-lg font-semibold text-white mt-0.5">62</div>
              <span className="text-[8px] text-emerald-400 flex items-center gap-0.5 mt-0.5 font-medium">
                Posts indexed
              </span>
            </div>
            <div className="px-3 py-1">
              <span className="text-[8px] tracking-wider text-white/35 uppercase font-medium">Breadth</span>
              <div className="text-lg font-semibold text-white mt-0.5">12</div>
              <span className="text-[8px] text-white/40 flex items-center gap-0.5 mt-0.5">
                Subject groups
              </span>
            </div>
            <div className="px-3 py-1">
              <span className="text-[8px] tracking-wider text-white/35 uppercase font-medium">Remaining</span>
              <div className="text-lg font-semibold text-white mt-0.5">412</div>
              <span className="text-[8px] text-amber-400 flex items-center gap-0.5 mt-0.5">
                Ready to draft
              </span>
            </div>
            <div className="px-3 py-1">
              <span className="text-[8px] tracking-wider text-white/35 uppercase font-medium">Max Reach</span>
              <div className="text-lg font-semibold text-white mt-0.5">3.1M</div>
              <span className="text-[8px] text-white/40 flex items-center gap-0.5 mt-0.5">
                Searches / mo
              </span>
            </div>
          </div>

          {/* Subject Cards (3 columns) */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[9px] font-semibold text-white/40 uppercase tracking-wider">
                Subjects Analysis
              </span>
              <span className="text-[8px] text-white/50 hover:text-white/80 cursor-pointer flex items-center gap-0.5">
                View all <ArrowUpRight className="w-2.5 h-2.5" />
              </span>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {subjects.map((subj, idx) => (
                <div
                  key={idx}
                  className="rounded-lg bg-white/[0.02] ring-1 ring-white/5 p-3 hover:bg-white/[0.04] hover:ring-white/10 transition-all cursor-pointer"
                >
                  <div className="flex items-start justify-between">
                    <span className="text-[10px] font-medium text-white/90">{subj.name}</span>
                    <span className={`text-[8px] px-1 py-0.5 rounded font-semibold border ${subj.color}`}>
                      {subj.score}
                    </span>
                  </div>
                  <div className="mt-2.5 flex items-center justify-between">
                    <span className="text-[8px] text-white/40 flex items-center gap-1">
                      <FileText className="w-2.5 h-2.5" />
                      {subj.articles}
                    </span>
                    <div className="w-8 h-1 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-white/60 rounded-full"
                        style={{ width: subj.score }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Drafting Inbox (Table) */}
          <div>
            <span className="text-[9px] font-semibold text-white/40 uppercase tracking-wider block mb-2">
              Drafting Inbox
            </span>
            <div className="rounded-lg bg-white/[0.02] ring-1 ring-white/5 overflow-hidden">
              <table className="w-full text-[10px] text-white/70 border-collapse">
                <thead>
                  <tr className="border-b border-white/5 bg-white/[0.01] text-white/40">
                    <th className="py-2 px-3 text-left font-medium">Question</th>
                    <th className="py-2 px-3 text-left font-medium">Volume</th>
                    <th className="py-2 px-3 text-left font-medium">Difficulty</th>
                    <th className="py-2 px-3 text-left font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {inboxRows.map((row, i) => (
                    <tr key={i} className="hover:bg-white/[0.01] transition-colors">
                      <td className="py-2 px-3 text-white/80 font-medium truncate max-w-[220px]">
                        {row.question}
                      </td>
                      <td className="py-2 px-3 text-white/50">{row.volume}</td>
                      <td className="py-2 px-3">
                        <span className={`px-1 py-0.5 rounded-sm text-[8px] ${
                          row.difficulty === 'Easy' ? 'text-emerald-400 bg-emerald-500/5' :
                          row.difficulty === 'Medium' ? 'text-amber-400 bg-amber-500/5' :
                          'text-rose-400 bg-rose-500/5'
                        }`}>
                          {row.difficulty}
                        </span>
                      </td>
                      <td className="py-2 px-3 text-[#febc2e]/80 flex items-center gap-1 font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#febc2e]/80 animate-pulse" />
                        {row.status}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
};

export default DashboardMockup;
