import { useEffect, useState } from 'react';
import { Activity, Cpu, Database, Eye, GitBranch, Layers, MousePointer2, ShieldCheck } from 'lucide-react';

type StageTab = 'bob' | 'findme' | 'bloom';

const STAGE_SCENES: Record<
  StageTab,
  {
    windowTitle: string;
    endpoint: string;
    statusLabel: string;
    steps: Array<{ label: string; detail: string; metric: string }>;
    logLine: string;
  }
> = {
  bob: {
    windowTitle: 'bob-studio // orchestrator',
    endpoint: 'POST /api/agent-tasks/dispatch',
    statusLabel: '11 Runners Armed',
    steps: [
      { label: 'Auth + Admin Map', detail: 'Firebase ID Token -> SHARED_ADMIN_ID', metric: '12ms' },
      { label: '3-Block Key Bag', detail: 'OpenRouter Dual Queue + 30 Gemini Pool', metric: '99.9% up' },
      { label: '16GB Worker Dispatch', detail: 'Obscura Browser + Graphify AST + Playwright', metric: 'workflow_dispatch' },
      { label: 'Vault Delivery', detail: 'SHA-256 Webhook -> Firestore + XLSX/PDF', metric: 'Signed' },
    ],
    logLine: '[runner-04] obscura fetched SPA (31MB RAM) -> graphify built 148 AST edges -> synced Web + Expo + Electron',
  },
  findme: {
    windowTitle: 'find-me // arcface-pipeline',
    endpoint: 'POST /api/search (consensus)',
    statusLabel: 'Zero False Positives',
    steps: [
      { label: 'Drive Deep Crawler', detail: 'Recursive camera folders, skip .mp4/.mov', metric: '5,000+ imgs' },
      { label: 'Foreground BBox Lock', detail: 'Dominant subject W x H extraction', metric: 'Isolated' },
      { label: 'Outlier Purging', detail: 'Pairwise cosine check drops < 0.35 refs', metric: '-92% noise' },
      { label: 'Crowd Density Guard', detail: 'Dynamic >= 0.45 threshold when >= 12 faces', metric: '98.5%+ prec' },
    ],
    logLine: '[faiss-index] queried 512-D ArcFace centroids across 2,063 stage frames -> 44 clean matches packed to ZIP',
  },
  bloom: {
    windowTitle: 'bloom // opportunity-atlas',
    endpoint: 'CRON /api/ingest + /api/resume/analyze',
    statusLabel: '400+ Live Listings',
    steps: [
      { label: '11 Domain Scrapers', detail: 'Devpost, Unstop, Internshala, Grants, Jobs', metric: '12h sweep' },
      { label: 'AI Provider Failover', detail: 'Groq llama-3.1 -> OpenRouter free pool', metric: '-98% dead' },
      { label: 'SSRF + Prompt Guard', detail: 'RFC1918 IP block + constant-time cron auth', metric: 'Hardened' },
      { label: 'Document Wallet', detail: 'Per-user isolated Cloudinary + ATS PDF audit', metric: '+40% ret' },
    ],
    logLine: '[bloom-atlas] swept 418 listings -> purged 19 expired links -> dispatched 14-track career alerts',
  },
};

export function BobTelemetryStage({ activeTab, onSelectTab }: { activeTab: StageTab; onSelectTab: (tab: StageTab) => void }) {
  const [activeBeat, setActiveBeat] = useState(0);
  const scene = STAGE_SCENES[activeTab];

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;
    const timer = window.setInterval(() => {
      setActiveBeat((prev) => (prev + 1) % 4);
    }, 2200);
    return () => window.clearInterval(timer);
  }, [activeTab]);

  return (
    <div className="cinema-panel-accent rounded-2xl overflow-hidden shadow-2xl">
      {/* Window Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-[#12384F] bg-[#071E2C]">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF6D04]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#F4F3EE]/50" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#64DBE8]/80" />
          </div>
          <span className="font-mono-tech text-xs text-[#95BAC6]">{scene.windowTitle}</span>
        </div>

        <div className="flex items-center gap-1.5">
          {(['bob', 'findme', 'bloom'] as StageTab[]).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => {
                onSelectTab(tab);
                setActiveBeat(0);
              }}
              className={`cursor-pointer px-2.5 py-1 rounded-md font-mono-tech text-[11px] uppercase tracking-wider transition-colors ${
                activeTab === tab
                  ? 'bg-[#FF6D04] text-[#04141E] font-bold'
                  : 'text-[#95BAC6] hover:text-[#F4F3EE] bg-[#0A2638]'
              }`}
            >
              {tab === 'bob' ? 'BoB' : tab === 'findme' ? 'Find Me' : 'Bloom'}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Stageshow Interior */}
      <div className="p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#12384F]">
          <div className="flex items-center gap-2 min-w-0">
            <Cpu className="w-4 h-4 text-[#FF6D04] shrink-0" />
            <span className="font-mono-tech text-xs text-[#F4F3EE] truncate">{scene.endpoint}</span>
          </div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FF6D04]/15 border border-[#FF6D04]/40 font-mono-tech text-[11px] text-[#F4F3EE]">
            <Activity className="w-3 h-3 text-[#FF6D04]" />
            {scene.statusLabel}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 relative">
          {scene.steps.map((step, idx) => {
            const focused = activeBeat === idx;
            const Icon = idx === 0 ? ShieldCheck : idx === 1 ? Layers : idx === 2 ? GitBranch : Database;
            return (
              <button
                key={step.label}
                type="button"
                onClick={() => setActiveBeat(idx)}
                onMouseEnter={() => setActiveBeat(idx)}
                className={`relative cursor-pointer text-left rounded-xl p-3 border transition-colors duration-200 ${
                  focused
                    ? 'bg-[#FF6D04]/12 border-[#FF6D04]/65'
                    : 'bg-[#071E2C]/85 border-[#12384F]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <div className="flex items-center gap-2">
                    <Icon className={`w-3.5 h-3.5 ${focused ? 'text-[#FF6D04]' : 'text-[#95BAC6]'}`} />
                    <span className="text-xs font-semibold text-[#F4F3EE]">{step.label}</span>
                  </div>
                  <span className="font-mono-tech text-[10px] text-[#FF6D04]">{step.metric}</span>
                </div>
                <p className="text-[11px] text-[#95BAC6] leading-relaxed">{step.detail}</p>
                {focused && (
                  <MousePointer2
                    aria-hidden="true"
                    className="w-3.5 h-3.5 text-[#FF6D04] absolute -bottom-1.5 right-3 drop-shadow"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Live Telemetry Terminal Strip */}
        <div className="rounded-lg bg-[#04141E] border border-[#12384F] px-3 py-2.5 flex items-center gap-2.5">
          <Eye className="w-3.5 h-3.5 text-[#FF6D04] shrink-0" />
          <code className="font-mono-tech text-[11px] text-[#95BAC6] break-all">{scene.logLine}</code>
        </div>
      </div>
    </div>
  );
}
