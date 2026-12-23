import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Cpu, Database, Lock, Radio, Shield, Smartphone } from 'lucide-react';
import { IconFrame, type IconTone } from './PremiumIcons';

interface TopoNode {
  id: string;
  projectId: string;
  label: string;
  sub: string;
  detail: string;
  x: number;
  y: number;
  tone: IconTone;
  icon: typeof Shield;
  accent?: boolean;
}

const NODES: TopoNode[] = [
  {
    id: 'client',
    projectId: 'arther-control',
    label: 'Mobile Cockpit',
    sub: 'NL Prompts',
    detail: 'ARTHER-CONTROL · React & Android',
    x: 92,
    y: 74,
    tone: 'neutral',
    icon: Smartphone,
  },
  {
    id: 'ws',
    projectId: 'arther-control',
    label: 'CF Tunnel + WS',
    sub: 'Adaptive FPS',
    detail: 'Low-bandwidth WebSocket relay',
    x: 308,
    y: 74,
    tone: 'amber',
    icon: Radio,
    accent: true,
  },
  {
    id: 'guard',
    projectId: 'adobe-ps-round4',
    label: 'Guardrail + SSRF',
    sub: 'Schema Checks',
    detail: 'Pydantic validation & SSRF boundary',
    x: 308,
    y: 194,
    tone: 'amber',
    icon: Shield,
    accent: true,
  },
  {
    id: 'api',
    projectId: 'campus-fix',
    label: 'FastAPI Pool',
    sub: '<100ms p95',
    detail: 'JWT Auth, AsyncIO, audit logging',
    x: 92,
    y: 194,
    tone: 'neutral',
    icon: Cpu,
  },
  {
    id: 'vault',
    projectId: 'secure-vault',
    label: 'AES-256 EAX',
    sub: 'PBKDF2 Salt',
    detail: 'Zero-plaintext encrypted vault',
    x: 92,
    y: 314,
    tone: 'emerald',
    icon: Lock,
    accent: true,
  },
  {
    id: 'db',
    projectId: 'campus-fix',
    label: 'PostgreSQL Pool',
    sub: '-40% latency',
    detail: 'Composite indexes & session isolation',
    x: 308,
    y: 314,
    tone: 'amber',
    icon: Database,
  },
];

const EDGES = [
  { from: 'client', to: 'ws', d: 'M162 74 L238 74', slow: false },
  { from: 'ws', to: 'guard', d: 'M308 108 L308 160', slow: false },
  { from: 'guard', to: 'api', d: 'M238 194 L162 194', slow: true },
  { from: 'api', to: 'vault', d: 'M92 228 L92 280', slow: true },
  { from: 'api', to: 'db', d: 'M152 220 L248 288', slow: false },
  { from: 'vault', to: 'db', d: 'M162 314 L238 314', slow: true },
];

export function SystemTopology({ onSelectProject }: { onSelectProject: (projectId: string) => void }) {
  const [hovered, setHovered] = useState<TopoNode>(NODES[4]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="surface-card rounded-2xl overflow-hidden relative"
      style={{ boxShadow: 'var(--shadow-lg)' }}
    >
      <div
        className="flex items-center justify-between px-4 py-2.5 hairline-b text-xs"
        style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--ink-secondary)' }}
      >
        <div className="flex items-center gap-2 font-medium">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--emerald)' }} />
          <span>System Architecture</span>
        </div>
        <span className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
          Tap node to inspect
        </span>
      </div>

      <div className="relative p-2.5 sm:p-4 blueprint-grid">
        <svg
          viewBox="0 0 400 388"
          className="w-full h-auto block select-none"
          role="img"
          aria-label="Interactive system architecture diagram linking to projects"
        >
          {EDGES.map((edge) => {
            const active = hovered.id === edge.from || hovered.id === edge.to;
            return (
              <g key={`${edge.from}-${edge.to}`}>
                <path
                  d={edge.d}
                  fill="none"
                  stroke={active ? 'var(--accent)' : 'var(--border-strong)'}
                  strokeOpacity={active ? 0.65 : 0.75}
                  strokeWidth={active ? 1.6 : 1.1}
                  strokeDasharray="4 4"
                />
                <path
                  d={edge.d}
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth={1.8}
                  strokeLinecap="round"
                  className={edge.slow ? 'packet-line-slow' : 'packet-line'}
                  opacity={active ? 1 : 0.4}
                />
              </g>
            );
          })}

          {NODES.map((node) => {
            const isActive = hovered.id === node.id;
            const Icon = node.icon;
            return (
              <g
                key={node.id}
                transform={`translate(${node.x - 70}, ${node.y - 34})`}
                onMouseEnter={() => setHovered(node)}
                onFocus={() => setHovered(node)}
                onClick={() => onSelectProject(node.projectId)}
                className="cursor-pointer focus:outline-none"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(node.projectId);
                  }
                }}
              >
                <rect
                  width="140"
                  height="68"
                  rx="12"
                  fill={isActive ? 'var(--surface-elevated)' : 'var(--surface)'}
                  stroke={
                    isActive
                      ? 'var(--accent)'
                      : node.accent
                        ? 'var(--accent-border)'
                        : 'var(--border-strong)'
                  }
                  strokeWidth={isActive ? 1.7 : 1}
                />
                <foreignObject x="10" y="10" width="120" height="48">
                  <div className="flex flex-col justify-between h-full">
                    <div className="flex items-center justify-between gap-1">
                      <Icon
                        style={{
                          width: 14,
                          height: 14,
                          color: isActive || node.accent ? 'var(--accent)' : 'var(--ink-secondary)',
                        }}
                      />
                      <span
                        className="font-mono-tech truncate"
                        style={{ fontSize: 9, color: 'var(--ink-muted)' }}
                      >
                        {node.sub}
                      </span>
                    </div>
                    <div
                      className="font-display font-semibold truncate"
                      style={{ fontSize: 12, color: 'var(--ink)' }}
                    >
                      {node.label}
                    </div>
                  </div>
                </foreignObject>
              </g>
            );
          })}
        </svg>
      </div>

      <button
        type="button"
        onClick={() => onSelectProject(hovered.projectId)}
        className="w-full px-3.5 sm:px-4 py-3 hairline-t flex items-center justify-between gap-3 text-left transition-colors cursor-pointer hover:bg-[var(--surface-hover)] min-h-[56px]"
        style={{ backgroundColor: 'var(--bg-subtle)' }}
      >
        <div className="flex items-center gap-3 min-w-0">
          <IconFrame tone={hovered.tone} size="sm">
            <hovered.icon className="w-4 h-4" />
          </IconFrame>
          <div className="min-w-0">
            <div className="font-display font-semibold text-xs truncate" style={{ color: 'var(--ink)' }}>
              {hovered.label}
            </div>
            <div className="text-[11px] truncate" style={{ color: 'var(--ink-secondary)' }}>
              {hovered.detail}
            </div>
          </div>
        </div>
        <ArrowUpRight className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} />
      </button>
    </motion.div>
  );
}
