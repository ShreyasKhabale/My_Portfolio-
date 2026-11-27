import { useState } from 'react';
import { motion } from 'motion/react';
import {
  BellRing,
  Check,
  FileText,
  Layers,
  MapPin,
  MessageSquare,
  Moon,
  Radio,
  RefreshCw,
  Send,
  Sun,
  Terminal,
  Wind,
} from 'lucide-react';

export function ProjectVisual({ projectId }: { projectId: string }) {
  switch (projectId) {
    case 'disaster-mesh':
      return <DisasterMeshVisual />;
    case 'greenmap':
      return <GreenMapVisual />;
    case 'ai-resume-analyzer':
      return <ResumeAnalyzerVisual />;
    case 'ai-adaptive-ui':
      return <AdaptiveUiVisual />;
    case 'techify':
    default:
      return <TechifyVisual />;
  }
}

function DisasterMeshVisual() {
  const [hopStage, setHopStage] = useState<number>(2);

  const stages = [
    'Nearby Discovery',
    'SOS Broadcast',
    'Multi-Hop Relay',
    'ACK Delivered',
  ];

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="w-full h-full min-h-[260px] bg-gradient-to-br from-[#060B14] via-[#09111F] to-[#05080F] p-5 flex flex-col justify-between relative overflow-hidden"
    >
      {/* Top Emergency Dashboard Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/[0.08]">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-md bg-cyan-400/15 border border-cyan-400/30 flex items-center justify-center text-cyan-300">
            <Radio className="w-4 h-4" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-100">
              DisasterMesh Control View
            </p>
            <p className="text-[10px] text-slate-400">
              Google Nearby Connections · Offline Relay
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setHopStage((prev) => (prev + 1) % stages.length)}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-cyan-400/15 hover:bg-cyan-400/25 border border-cyan-400/35 text-[11px] font-medium text-cyan-200 transition-colors cursor-pointer"
        >
          <RefreshCw className="w-3 h-3" aria-hidden="true" />
          <span>Step Relay ({stages[hopStage]})</span>
        </button>
      </div>

      {/* Mesh Network Graph */}
      <div className="my-3 rounded-xl border border-white/[0.08] bg-[#04070D] p-3">
        <svg
          viewBox="0 0 420 130"
          className="w-full h-28"
          role="img"
          aria-label="DisasterMesh multi-hop communication dashboard"
        >
          {/* Relay Links */}
          <line x1="55" y1="65" x2="165" y2="38" stroke="#22D3EE" strokeOpacity={hopStage >= 1 ? 0.8 : 0.25} strokeWidth="1.8" />
          <line x1="165" y1="38" x2="275" y2="84" stroke="#3B82F6" strokeOpacity={hopStage >= 2 ? 0.85 : 0.25} strokeWidth="1.8" />
          <line x1="275" y1="84" x2="365" y2="48" stroke="#22D3EE" strokeOpacity={hopStage >= 3 ? 0.9 : 0.25} strokeWidth="1.8" />
          <line x1="55" y1="65" x2="165" y2="96" stroke="#64748B" strokeOpacity="0.3" strokeDasharray="3 3" />
          <line x1="165" y1="96" x2="275" y2="84" stroke="#64748B" strokeOpacity="0.3" strokeDasharray="3 3" />

          {/* Moving Pulse */}
          <motion.circle
            r="4"
            fill="#22D3EE"
            animate={{
              cx: hopStage === 0 ? 55 : hopStage === 1 ? 165 : hopStage === 2 ? 275 : 365,
              cy: hopStage === 0 ? 65 : hopStage === 1 ? 38 : hopStage === 2 ? 84 : 48,
            }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          />

          {[
            { x: 55, y: 65, label: 'SOS Device', active: hopStage >= 0 },
            { x: 165, y: 38, label: 'Relay A', active: hopStage >= 1 },
            { x: 165, y: 96, label: 'Nearby Peer', active: false },
            { x: 275, y: 84, label: 'Relay B', active: hopStage >= 2 },
            { x: 365, y: 48, label: 'Responder', active: hopStage >= 3 },
          ].map((node) => (
            <g key={node.label}>
              <circle
                cx={node.x}
                cy={node.y}
                r="12"
                fill="#0A1220"
                stroke={node.active ? '#22D3EE' : '#334155'}
                strokeWidth="1.4"
              />
              <circle
                cx={node.x}
                cy={node.y}
                r="4"
                fill={node.active ? '#22D3EE' : '#475569'}
              />
              <text
                x={node.x}
                y={node.y + 22}
                textAnchor="middle"
                fill={node.active ? '#E2E8F0' : '#64748B'}
                fontSize="9"
                fontFamily="JetBrains Mono, monospace"
              >
                {node.label}
              </text>
            </g>
          ))}
        </svg>
      </div>

      {/* Bottom Protocol Pillars */}
      <div className="grid grid-cols-3 gap-2 text-[11px]">
        <div className="rounded-lg bg-white/[0.03] border border-white/[0.07] px-2.5 py-2 flex items-center gap-1.5 text-slate-300">
          <BellRing className="w-3.5 h-3.5 text-cyan-400 shrink-0" aria-hidden="true" />
          <span className="truncate">SOS Alerting</span>
        </div>
        <div className="rounded-lg bg-white/[0.03] border border-white/[0.07] px-2.5 py-2 flex items-center gap-1.5 text-slate-300">
          <Check className="w-3.5 h-3.5 text-cyan-400 shrink-0" aria-hidden="true" />
          <span className="truncate">Dedup &amp; ACK</span>
        </div>
        <div className="rounded-lg bg-white/[0.03] border border-white/[0.07] px-2.5 py-2 flex items-center gap-1.5 text-slate-300">
          <Send className="w-3.5 h-3.5 text-cyan-400 shrink-0" aria-hidden="true" />
          <span className="truncate">Retry Queue</span>
        </div>
      </div>
    </div>
  );
}

function GreenMapVisual() {
  const [layer, setLayer] = useState<'wind' | 'region'>('wind');

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="w-full h-full min-h-[220px] bg-gradient-to-br from-[#060B14] via-[#08131E] to-[#050910] p-4 flex flex-col justify-between"
    >
      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-white/[0.08]">
        <div className="flex items-center gap-2">
          <Wind className="w-4 h-4 text-cyan-400" aria-hidden="true" />
          <span className="text-xs font-semibold text-slate-100">
            GreenMap GIS Explorer
          </span>
        </div>
        <div className="flex items-center gap-1 bg-[#04070D] border border-white/[0.08] rounded-md p-0.5">
          <button
            type="button"
            onClick={() => setLayer('wind')}
            className={`px-2 py-0.5 text-[10px] rounded cursor-pointer ${
              layer === 'wind' ? 'bg-cyan-400/20 text-cyan-300' : 'text-slate-400'
            }`}
          >
            Wind Layer
          </button>
          <button
            type="button"
            onClick={() => setLayer('region')}
            className={`px-2 py-0.5 text-[10px] rounded cursor-pointer ${
              layer === 'region' ? 'bg-cyan-400/20 text-cyan-300' : 'text-slate-400'
            }`}
          >
            PostGIS Grid
          </button>
        </div>
      </div>

      <div className="my-2.5 rounded-xl border border-white/[0.08] bg-[#04070D] p-3 relative overflow-hidden">
        <svg viewBox="0 0 320 100" className="w-full h-24" role="img" aria-label="Geospatial wind and regional analysis map">
          {/* Spatial Grid */}
          <path d="M0 25 H320 M0 50 H320 M0 75 H320 M80 0 V100 M160 0 V100 M240 0 V100" stroke="#1E293B" strokeWidth="0.6" />
          {layer === 'wind' ? (
            <>
              <path d="M 15 70 Q 95 25 180 52 T 305 26" fill="none" stroke="#22D3EE" strokeWidth="1.5" />
              <path d="M 15 86 Q 110 42 195 68 T 305 42" fill="none" stroke="#3B82F6" strokeWidth="1.3" />
              <path d="M 15 50 Q 85 12 165 34 T 305 14" fill="none" stroke="#22D3EE" strokeOpacity="0.45" strokeWidth="1" />
            </>
          ) : (
            <>
              <polygon points="55,22 145,16 175,62 85,78" fill="#22D3EE" fillOpacity="0.14" stroke="#22D3EE" strokeWidth="1.2" />
              <polygon points="175,62 265,30 290,76 200,88" fill="#8B5CF6" fillOpacity="0.14" stroke="#8B5CF6" strokeWidth="1.2" />
            </>
          )}
          <circle cx="120" cy="45" r="4" fill="#22D3EE" />
          <circle cx="235" cy="54" r="4" fill="#3B82F6" />
        </svg>
      </div>

      <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
        <span className="flex items-center gap-1">
          <MapPin className="w-3 h-3 text-cyan-400" aria-hidden="true" />
          PostGIS Spatial Index
        </span>
        <span className="text-cyan-300">FastAPI · Neon</span>
      </div>
    </div>
  );
}

function ResumeAnalyzerVisual() {
  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="w-full h-full min-h-[220px] bg-gradient-to-br from-[#060B14] via-[#0B1020] to-[#05080F] p-4 flex flex-col justify-between"
    >
      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-white/[0.08]">
        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-cyan-400" aria-hidden="true" />
          <span className="text-xs font-semibold text-slate-100">
            Resume Analysis Workspace
          </span>
        </div>
        <span className="font-mono text-[10px] text-cyan-300">PDF / DOCX Parser</span>
      </div>

      <div className="my-2.5 space-y-2.5">
        <div className="rounded-lg border border-white/[0.08] bg-[#04070D] p-3">
          <p className="text-[10px] text-slate-400 mb-1.5">Extracted Technical Skills (NLP)</p>
          <div className="flex flex-wrap gap-1.5">
            {['Python', 'Flask', 'NLP', 'Scikit-learn', 'React'].map((skill) => (
              <span
                key={skill}
                className="px-2 py-0.5 rounded bg-cyan-400/10 border border-cyan-400/25 text-[10px] text-cyan-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg border border-white/[0.08] bg-[#04070D] p-2.5">
            <p className="text-[10px] text-slate-400">ATS Compatibility</p>
            <p className="text-xs font-medium text-slate-100 mt-0.5">
              Keyword &amp; Section Audit
            </p>
          </div>
          <div className="rounded-lg border border-white/[0.08] bg-[#04070D] p-2.5">
            <p className="text-[10px] text-slate-400">ML Classifier</p>
            <p className="text-xs font-medium text-slate-100 mt-0.5">
              Job-Role Prediction
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
        <span>Scikit-learn + NLP</span>
        <span className="text-cyan-300">Improvement Feedback</span>
      </div>
    </div>
  );
}

function AdaptiveUiVisual() {
  const [darkAdapted, setDarkAdapted] = useState(true);

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="w-full h-full min-h-[220px] bg-gradient-to-br from-[#060B14] via-[#0B1120] to-[#05080F] p-4 flex flex-col justify-between"
    >
      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-white/[0.08]">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-cyan-400" aria-hidden="true" />
          <span className="text-xs font-semibold text-slate-100">
            Browser Extension Popup
          </span>
        </div>
        <button
          type="button"
          onClick={() => setDarkAdapted((prev) => !prev)}
          className="inline-flex items-center gap-1 px-2 py-1 rounded bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-[10px] text-cyan-300 cursor-pointer"
        >
          {darkAdapted ? <Moon className="w-3 h-3" /> : <Sun className="w-3 h-3" />}
          <span>{darkAdapted ? 'Dark Theme' : 'Light Theme'}</span>
        </button>
      </div>

      <div
        className={`my-2.5 rounded-xl border p-3 transition-colors ${
          darkAdapted
            ? 'bg-[#04070D] border-cyan-400/30 text-slate-200'
            : 'bg-slate-100 border-slate-300 text-slate-900'
        }`}
      >
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-semibold">Adaptive Webpage Preview</span>
          <span className="text-[10px] opacity-75">UI Customization</span>
        </div>
        <div className="space-y-1.5">
          <div className={`h-2 w-3/4 rounded ${darkAdapted ? 'bg-slate-700' : 'bg-slate-300'}`} />
          <div className={`h-2 w-1/2 rounded ${darkAdapted ? 'bg-slate-800' : 'bg-slate-200'}`} />
        </div>
        <div className="mt-3 pt-2 border-t border-current/10 flex items-center gap-1.5 text-[10px]">
          <MessageSquare className="w-3 h-3 text-cyan-400" aria-hidden="true" />
          <span>Cloudflare Worker Chat API Connected</span>
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
        <span>Extension · JS / CSS</span>
        <span className="text-cyan-300">Cloudflare Workers</span>
      </div>
    </div>
  );
}

function TechifyVisual() {
  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="w-full h-full min-h-[220px] bg-gradient-to-br from-[#060B14] via-[#0A111D] to-[#05080F] p-4 flex flex-col justify-between"
    >
      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-white/[0.08]">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-cyan-400" aria-hidden="true" />
          <span className="text-xs font-semibold text-slate-100">
            Tecthify Solver Interface
          </span>
        </div>
        <span className="font-mono text-[10px] text-cyan-300">Web App</span>
      </div>

      <div className="my-2.5 rounded-xl border border-white/[0.08] bg-[#04070D] p-3 space-y-2.5">
        <div className="flex items-center justify-between text-[11px]">
          <span className="text-slate-400">Input Problem</span>
          <span className="text-cyan-300 font-mono">AI/ML Assisted</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5 text-center text-[10px]">
          {['Analyze', 'Structure', 'Resolve'].map((step) => (
            <div
              key={step}
              className="py-1.5 rounded bg-white/[0.04] border border-white/[0.07] text-slate-200 font-medium"
            >
              {step}
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
        <span>HTML · CSS · JavaScript</span>
        <span className="text-cyan-300">AI/ML Logic</span>
      </div>
    </div>
  );
}
