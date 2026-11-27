import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Brain,
  Code2,
  Cpu,
  Database,
  Globe,
  Radio,
  Server,
  Smartphone,
  Terminal,
} from 'lucide-react';
import { BorderBeam } from './ui/border-beam';
import { GlowingEffect } from './ui/glowing-effect';
import { CursorSpotlight } from './ui/spotlight';

type WorkspaceTab = 'mesh' | 'gis' | 'ai';

const TABS: { id: WorkspaceTab; label: string; tech: string }[] = [
  { id: 'mesh', label: 'DisasterMesh', tech: 'Kotlin · Nearby API' },
  { id: 'gis', label: 'GreenMap', tech: 'FastAPI · PostGIS' },
  { id: 'ai', label: 'AI Stack', tech: 'Python · NLP' },
];

const CORE_STACK = [
  { name: 'Python', icon: Terminal },
  { name: 'React', icon: Code2 },
  { name: 'Kotlin', icon: Smartphone },
  { name: 'FastAPI', icon: Server },
  { name: 'AI/ML', icon: Brain },
];

export function HeroWorkspace() {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('mesh');

  return (
    <div className="relative h-full flex flex-col justify-between gap-4">
      {/* Main Floating Developer Workspace Window */}
      <div className="relative flex-1 rounded-2xl border border-white/[0.1] bg-[#080C15]/90 backdrop-blur-xl shadow-[0_24px_60px_rgba(0,0,0,0.6)] overflow-hidden flex flex-col">
        <BorderBeam size={140} duration={9} colorFrom="#22D3EE" colorTo="#8B5CF6" />
        <GlowingEffect proximity={70} inactiveZone={0.45} spread={30} borderWidth={1} />
        <CursorSpotlight size={280} color="rgba(34, 211, 238, 0.12)" />

        {/* Workspace Top Chrome */}
        <div className="relative z-10 flex items-center justify-between gap-3 px-4 py-3 border-b border-white/[0.08] bg-white/[0.02]">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-700" aria-hidden="true" />
            <span className="w-2.5 h-2.5 rounded-full bg-slate-700" aria-hidden="true" />
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400/70" aria-hidden="true" />
            <span className="ml-2 font-mono text-[11px] text-slate-400 truncate">
              workspace.shreyas
            </span>
          </div>

          {/* Interactive Workspace Mode Switcher */}
          <div
            role="tablist"
            aria-label="Engineering workspace preview"
            className="flex items-center gap-1 bg-[#05080F] border border-white/[0.08] rounded-lg p-0.5"
          >
            {TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-cyan-400/15 text-cyan-300 border border-cyan-400/30'
                      : 'text-slate-400 hover:text-slate-200 border border-transparent'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Workspace Interactive Canvas */}
        <div className="relative z-10 flex-1 p-5 flex flex-col justify-between gap-4">
          <AnimatePresence mode="wait">
            {activeTab === 'mesh' && (
              <motion.div
                key="mesh"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-cyan-300 flex items-center gap-1.5">
                    <Radio className="w-3.5 h-3.5" aria-hidden="true" />
                    Peer-to-Peer Mesh Topology
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">
                    Kotlin · Nearby Connections
                  </span>
                </div>

                {/* Mesh Topology SVG Diagram */}
                <div className="relative rounded-xl border border-white/[0.08] bg-[#05080F] p-4 overflow-hidden">
                  <svg
                    viewBox="0 0 360 120"
                    className="w-full h-28"
                    role="img"
                    aria-label="Multi-hop peer-to-peer SOS relay topology"
                  >
                    <defs>
                      <linearGradient id="mesh-line" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.25" />
                        <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.7" />
                        <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.9" />
                      </linearGradient>
                    </defs>

                    {/* Connection Arcs */}
                    <path
                      d="M 48 64 Q 112 22 178 58"
                      fill="none"
                      stroke="url(#mesh-line)"
                      strokeWidth="1.6"
                      strokeDasharray="4 3"
                    />
                    <path
                      d="M 178 58 Q 246 92 312 52"
                      fill="none"
                      stroke="url(#mesh-line)"
                      strokeWidth="1.6"
                    />
                    <path
                      d="M 48 64 Q 178 112 312 52"
                      fill="none"
                      stroke="#8B5CF6"
                      strokeOpacity="0.35"
                      strokeWidth="1"
                      strokeDasharray="3 4"
                    />

                    {/* Animated Signal Packet */}
                    <motion.circle
                      r="3.5"
                      fill="#22D3EE"
                      animate={{
                        cx: [48, 114, 178, 245, 312],
                        cy: [64, 38, 58, 76, 52],
                      }}
                      transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                    />

                    {/* Nodes */}
                    {[
                      { x: 48, y: 64, label: 'Origin SOS' },
                      { x: 178, y: 58, label: 'Relay Hop' },
                      { x: 312, y: 52, label: 'ACK Target' },
                    ].map((node) => (
                      <g key={node.label}>
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r="13"
                          fill="#0B1320"
                          stroke="#22D3EE"
                          strokeOpacity="0.55"
                          strokeWidth="1.2"
                        />
                        <circle cx={node.x} cy={node.y} r="4" fill="#22D3EE" />
                        <text
                          x={node.x}
                          y={node.y + 26}
                          textAnchor="middle"
                          fill="#94A3B8"
                          fontSize="9"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          {node.label}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>

                {/* Clean Code Block */}
                <div className="rounded-xl border border-white/[0.07] bg-[#05080F] p-3.5 font-mono text-[11px] leading-relaxed text-slate-300">
                  <div className="text-slate-500 mb-1">DisasterMeshRelay.kt</div>
                  <div>
                    <span className="text-violet-400">fun</span>{' '}
                    <span className="text-cyan-300">relaySosPacket</span>(packet: SosPacket) {'{'}
                  </div>
                  <div className="pl-4 text-slate-300">
                    if (seenCache.contains(packet.id)) <span className="text-violet-400">return</span>
                  </div>
                  <div className="pl-4 text-slate-300">
                    nearbyClient.sendPayload(peers, packet.withAck())
                  </div>
                  <div>{'}'}</div>
                </div>
              </motion.div>
            )}

            {activeTab === 'gis' && (
              <motion.div
                key="gis"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-cyan-300 flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                    GIS &amp; Renewable Energy Layer
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">
                    FastAPI · PostGIS
                  </span>
                </div>

                {/* GIS Contour Visual */}
                <div className="relative rounded-xl border border-white/[0.08] bg-[#05080F] p-4 overflow-hidden">
                  <svg
                    viewBox="0 0 360 120"
                    className="w-full h-28"
                    role="img"
                    aria-label="GIS elevation contour and wind resource assessment layer"
                  >
                    {/* Topographic Contours */}
                    <path
                      d="M 10 95 Q 90 40 175 72 T 350 38"
                      fill="none"
                      stroke="#22D3EE"
                      strokeOpacity="0.45"
                      strokeWidth="1.2"
                    />
                    <path
                      d="M 10 75 Q 105 22 195 58 T 350 22"
                      fill="none"
                      stroke="#3B82F6"
                      strokeOpacity="0.45"
                      strokeWidth="1.2"
                    />
                    <path
                      d="M 10 112 Q 115 68 210 88 T 350 62"
                      fill="none"
                      stroke="#8B5CF6"
                      strokeOpacity="0.35"
                      strokeWidth="1"
                    />
                    {/* Spatial Region Markers */}
                    <circle cx="145" cy="54" r="5" fill="#22D3EE" fillOpacity="0.25" stroke="#22D3EE" />
                    <circle cx="255" cy="46" r="5" fill="#3B82F6" fillOpacity="0.25" stroke="#3B82F6" />
                  </svg>
                  <div className="mt-1 flex items-center justify-between font-mono text-[10px] text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <Database className="w-3 h-3 text-cyan-400" aria-hidden="true" />
                      PostgreSQL + Neon + PostGIS
                    </span>
                    <span className="text-cyan-300">Wind &amp; Regional GIS</span>
                  </div>
                </div>

                <div className="rounded-xl border border-white/[0.07] bg-[#05080F] p-3.5 font-mono text-[11px] leading-relaxed text-slate-300">
                  <div className="text-slate-500 mb-1">spatial_assessment.py</div>
                  <div>
                    <span className="text-violet-400">@app.get</span>(
                    <span className="text-cyan-300">&quot;/api/wind-analysis&quot;</span>)
                  </div>
                  <div className="pl-4">
                    <span className="text-violet-400">return</span> postgis.query_region(geom, ml_model)
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'ai' && (
              <motion.div
                key="ai"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-cyan-300 flex items-center gap-1.5">
                    <Cpu className="w-3.5 h-3.5" aria-hidden="true" />
                    Applied NLP &amp; ML Pipeline
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">
                    Flask · Scikit-learn
                  </span>
                </div>

                {/* Pipeline Flow Cards */}
                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    { step: '01', title: 'Document Parse', sub: 'PDF / DOCX' },
                    { step: '02', title: 'NLP Extract', sub: 'Skills & Keywords' },
                    { step: '03', title: 'Role Match', sub: 'ATS & Prediction' },
                  ].map((node) => (
                    <div
                      key={node.step}
                      className="rounded-xl border border-white/[0.08] bg-[#05080F] p-3"
                    >
                      <span className="font-mono text-[10px] text-cyan-400">{node.step}</span>
                      <p className="text-xs font-medium text-slate-100 mt-1">{node.title}</p>
                      <p className="text-[11px] text-slate-400 mt-0.5">{node.sub}</p>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl border border-white/[0.07] bg-[#05080F] p-3.5 font-mono text-[11px] leading-relaxed text-slate-300">
                  <div className="text-slate-500 mb-1">resume_pipeline.py</div>
                  <div>
                    skills = nlp.extract_entities(resume_text)
                  </div>
                  <div>
                    role = clf.predict(vectorizer.transform([skills]))
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bottom Tech Stack Strip inside Workspace */}
          <div className="pt-3 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {CORE_STACK.map((item) => {
                const Icon = item.icon;
                return (
                  <span
                    key={item.name}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-[11px] font-medium text-slate-200"
                  >
                    <Icon className="w-3 h-3 text-cyan-400" aria-hidden="true" />
                    {item.name}
                  </span>
                );
              })}
            </div>
            <span className="text-[11px] text-slate-400">MITAOE · B.Tech IT</span>
          </div>
        </div>
      </div>

      {/* Connected Mini Project Previews Row */}
      <div className="grid grid-cols-3 gap-3">
        {[
          {
            id: 'mesh' as WorkspaceTab,
            name: 'DisasterMesh',
            sub: 'Android Mesh SOS',
          },
          {
            id: 'gis' as WorkspaceTab,
            name: 'GreenMap',
            sub: 'GIS + ML Platform',
          },
          {
            id: 'ai' as WorkspaceTab,
            name: 'AI Resume & UI',
            sub: 'NLP & Extensions',
          },
        ].map((card) => {
          const isSelected = activeTab === card.id;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => setActiveTab(card.id)}
              className={`text-left p-3 rounded-xl border transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-cyan-400/[0.08] border-cyan-400/40'
                  : 'bg-[#080C15]/80 border-white/[0.08] hover:border-white/[0.2]'
              }`}
            >
              <p className="font-display text-xs font-semibold text-slate-100 truncate">
                {card.name}
              </p>
              <p className="text-[11px] text-slate-400 truncate mt-0.5">{card.sub}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
