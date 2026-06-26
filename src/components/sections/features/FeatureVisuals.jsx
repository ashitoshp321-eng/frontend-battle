import React, { useEffect, useState } from 'react';

// Feature 1: Intelligent Log Ingestion Visual
export function VisualIngestion() {
  return (
    <div className="w-full h-48 rounded-xl bg-oceanic-noir-dark/60 border border-glass-border overflow-hidden relative p-4 flex items-center justify-center">
      {/* Moving background stars/particles */}
      <div className="absolute inset-0 bg-[radial-gradient(#114C5A_1px,transparent_1px)] [background-size:16px_16px] opacity-30" />
      
      <svg className="w-full h-full max-w-sm" viewBox="0 0 400 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Source Nodes */}
        <rect x="20" y="20" width="80" height="28" rx="6" fill="#172B36" stroke="rgba(241, 246, 244, 0.15)" strokeWidth="1.5" />
        <text x="60" y="38" fill="#F1F6F4" fontSize="10" fontFamily="monospace" textAnchor="middle">LOG STREAM</text>
        
        <rect x="20" y="66" width="80" height="28" rx="6" fill="#172B36" stroke="rgba(241, 246, 244, 0.15)" strokeWidth="1.5" />
        <text x="60" y="84" fill="#F1F6F4" fontSize="10" fontFamily="monospace" textAnchor="middle">CSV DUMP</text>
        
        <rect x="20" y="112" width="80" height="28" rx="6" fill="#172B36" stroke="rgba(241, 246, 244, 0.15)" strokeWidth="1.5" />
        <text x="60" y="130" fill="#F1F6F4" fontSize="10" fontFamily="monospace" textAnchor="middle">SQL DUMP</text>

        {/* Target Node (AI Parser) */}
        <circle cx="210" cy="80" r="28" fill="#114C5A" stroke="#FFC801" strokeWidth="2" className="animate-pulse" />
        <text x="210" y="84" fill="#FFC801" fontSize="11" fontFamily="monospace" fontWeight="bold" textAnchor="middle">NEXUS</text>

        {/* Output Node (Structured JSON) */}
        <rect x="300" y="52" width="80" height="56" rx="6" fill="#172B36" stroke="#FF9932" strokeWidth="1.5" />
        <text x="340" y="74" fill="#FF9932" fontSize="10" fontFamily="monospace" textAnchor="middle">{`{ JSON }`}</text>
        <text x="340" y="90" fill="rgba(241, 246, 244, 0.5)" fontSize="9" fontFamily="sans-serif" textAnchor="middle">Structured</text>

        {/* Connection Lines (Dash offset moving elements) */}
        <path d="M100 34 L182 80" stroke="rgba(241, 246, 244, 0.2)" strokeWidth="1.5" />
        <path d="M100 80 L182 80" stroke="rgba(241, 246, 244, 0.2)" strokeWidth="1.5" />
        <path d="M100 126 L182 80" stroke="rgba(241, 246, 244, 0.2)" strokeWidth="1.5" />
        <path d="M238 80 L300 80" stroke="rgba(255, 200, 1, 0.4)" strokeWidth="1.5" />

        {/* Moving Packets (Animated circles) */}
        <circle r="3" fill="#FFC801">
          <animateMotion dur="3s" repeatCount="indefinite" path="M100 34 L182 80" />
        </circle>
        <circle r="3" fill="#D9E8E2">
          <animateMotion dur="2.2s" repeatCount="indefinite" path="M100 80 L182 80" />
        </circle>
        <circle r="3" fill="#FF9932">
          <animateMotion dur="3.5s" repeatCount="indefinite" path="M100 126 L182 80" />
        </circle>
        <circle r="4" fill="#FF9932">
          <animateMotion dur="1.8s" repeatCount="indefinite" path="M238 80 L300 80" />
        </circle>
      </svg>
    </div>
  );
}

// Feature 2: Self-Healing Pipelines Visual
export function VisualPipelines() {
  const [percent, setPercent] = useState(99.4);

  // Subtle state mutation to simulate dynamic updates without blocking parent
  useEffect(() => {
    const timer = setInterval(() => {
      setPercent(p => {
        const diff = (Math.random() - 0.5) * 0.15;
        const next = Math.max(98.5, Math.min(100.0, p + diff));
        return parseFloat(next.toFixed(2));
      });
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full h-48 rounded-xl bg-oceanic-noir-dark/60 border border-glass-border overflow-hidden relative p-4 flex flex-col justify-between">
      {/* Top dashboard details */}
      <div className="flex justify-between items-center text-[10px] font-mono">
        <span className="text-mystic-mint/40">ANOMALY DETECTOR: ON</span>
        <span className="text-forsythia font-bold">HEALTH: {percent}%</span>
      </div>

      {/* Waveform/Metric visualizer */}
      <div className="w-full h-24 flex items-end gap-1.5 px-2 relative" aria-hidden="true">
        {/* Background reference lines */}
        <div className="absolute inset-x-0 top-1/4 border-t border-glass-border" />
        <div className="absolute inset-x-0 top-2/4 border-t border-glass-border" />
        <div className="absolute inset-x-0 top-3/4 border-t border-glass-border" />

        {/* Live-looking dynamic bars */}
        {[30, 45, 60, 40, 80, 95, 70, 85, 90, 50, 60, 75, 99, 82, 60, 45, 75, 95, 100].map((height, idx) => (
          <div key={idx} className="flex-1 rounded-t-sm relative overflow-hidden" style={{ height: `${height}%` }}>
            <div 
              className={`w-full h-full transition-all duration-700 ${
                idx === 12 
                  ? 'bg-forsythia animate-pulse shadow-md shadow-forsythia/35' 
                  : idx > 12 
                    ? 'bg-deep-saffron' 
                    : 'bg-nocturnal-expedition'
              }`} 
            />
          </div>
        ))}
      </div>

      {/* Footer alert message */}
      <div className="flex justify-between items-center text-[10px] font-mono bg-oceanic-noir-light/30 px-3 py-1.5 rounded-lg border border-glass-border">
        <span className="text-deep-saffron flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 bg-deep-saffron rounded-full animate-ping" />
          SCHEMA DRIFT DETECTED
        </span>
        <span className="text-mystic-mint font-bold uppercase">Auto-Healed [0.08s]</span>
      </div>
    </div>
  );
}

// Feature 3: Sovereign Integrations Cluster Visual
export function VisualIntegrations() {
  return (
    <div className="w-full h-48 rounded-xl bg-oceanic-noir-dark/60 border border-glass-border overflow-hidden relative p-4 flex items-center justify-center">
      {/* Central glow */}
      <div className="absolute w-24 h-24 rounded-full bg-nocturnal-expedition/30 blur-xl animate-pulse-slow" />
      
      <svg className="w-full h-full max-w-sm" viewBox="0 0 300 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Core Center Node */}
        <circle cx="150" cy="80" r="22" fill="#172B36" stroke="#D9E8E2" strokeWidth="2" />
        <circle cx="150" cy="80" r="16" fill="#114C5A" className="animate-pulse" />
        <path d="M145 80 H155 M150 75 V85" stroke="#F1F6F4" strokeWidth="2" strokeLinecap="round" />

        {/* Orbit Node 1: Snowflake Mock */}
        <g className="animate-float" style={{ animationDelay: '0s' }}>
          <circle cx="60" cy="40" r="16" fill="#172B36" stroke="rgba(241, 246, 244, 0.15)" strokeWidth="1.5" />
          <path d="M56 40 H64 M60 36 V44" stroke="#D9E8E2" strokeWidth="1" />
          <text x="60" y="68" fill="rgba(241, 246, 244, 0.5)" fontSize="8" fontFamily="monospace" textAnchor="middle">SNOWFLAKE</text>
        </g>

        {/* Orbit Node 2: BigQuery Mock */}
        <g className="animate-float" style={{ animationDelay: '1.5s' }}>
          <circle cx="240" cy="40" r="16" fill="#172B36" stroke="rgba(241, 246, 244, 0.15)" strokeWidth="1.5" />
          <polygon points="240,32 246,44 234,44" fill="#FFC801" />
          <text x="240" y="68" fill="rgba(241, 246, 244, 0.5)" fontSize="8" fontFamily="monospace" textAnchor="middle">BIGQUERY</text>
        </g>

        {/* Orbit Node 3: PostgreSQL Mock */}
        <g className="animate-float" style={{ animationDelay: '3s' }}>
          <circle cx="150" cy="130" r="16" fill="#172B36" stroke="rgba(241, 246, 244, 0.15)" strokeWidth="1.5" />
          <rect x="144" y="124" width="12" height="12" rx="2" fill="#FF9932" />
          <text x="150" y="154" fill="rgba(241, 246, 244, 0.5)" fontSize="8" fontFamily="monospace" textAnchor="middle">POSTGRES</text>
        </g>

        {/* Connective Paths */}
        <line x1="76" y1="48" x2="132" y2="72" stroke="rgba(241, 246, 244, 0.15)" strokeWidth="1.5" strokeDasharray="4 4" />
        <line x1="224" y1="48" x2="168" y2="72" stroke="rgba(241, 246, 244, 0.15)" strokeWidth="1.5" strokeDasharray="4 4" />
        <line x1="150" y1="114" x2="150" y2="102" stroke="rgba(241, 246, 244, 0.15)" strokeWidth="1.5" strokeDasharray="4 4" />

        {/* Traveling light signals along connections */}
        <circle r="2.5" fill="#FFC801">
          <animateMotion dur="2.5s" repeatCount="indefinite" path="M76 48 L132 72" />
        </circle>
        <circle r="2.5" fill="#FF9932">
          <animateMotion dur="2.8s" repeatCount="indefinite" path="M224 48 L168 72" />
        </circle>
        <circle r="2.5" fill="#D9E8E2">
          <animateMotion dur="1.5s" repeatCount="indefinite" path="M150 114 L150 102" />
        </circle>
      </svg>
    </div>
  );
}

// Feature 4: Autonomous Code Sandbox Terminal
export function VisualSandbox() {
  const [lines, setLines] = useState([
    { text: 'npm run compiler --pipeline=autogen', type: 'cmd' },
    { text: '[info] Scanning SQL database source schema...', type: 'sys' },
    { text: '[code] const transform = (row) => row.active ? row : null;', type: 'code' },
    { text: '[info] Compiled sandbox executable [OK]', type: 'success' }
  ]);

  useEffect(() => {
    const stream = [
      { text: '[info] Running integration validation tests...', type: 'sys' },
      { text: '[code] let validated = transform({ id: 104, active: true });', type: 'code' },
      { text: '[success] Match found. Output generated [1ms]', type: 'success' },
      { text: '[info] Syncing local target nodes with Cloud Warehouse...', type: 'sys' },
      { text: 'pipeline successfully completed!', type: 'success' }
    ];

    let currentIdx = 0;
    const interval = setInterval(() => {
      if (currentIdx < stream.length) {
        const nextLine = stream[currentIdx];
        setLines((prev) => [...prev.slice(1), nextLine]);
        currentIdx++;
      } else {
        // Reset console state
        setLines([
          { text: 'npm run compiler --pipeline=autogen', type: 'cmd' },
          { text: '[info] Scanning SQL database source schema...', type: 'sys' },
          { text: '[code] const transform = (row) => row.active ? row : null;', type: 'code' },
          { text: '[info] Compiled sandbox executable [OK]', type: 'success' }
        ]);
        currentIdx = 0;
      }
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-48 rounded-xl bg-[#091014] border border-glass-border overflow-hidden relative p-4 flex flex-col font-mono text-[10px] text-left">
      {/* Terminal Title Bar */}
      <div className="flex items-center gap-1.5 pb-2 border-b border-glass-border/30 mb-2">
        <span className="w-2.5 h-2.5 rounded-full bg-deep-saffron/80" />
        <span className="w-2.5 h-2.5 rounded-full bg-forsythia/80" />
        <span className="w-2.5 h-2.5 rounded-full bg-mystic-mint/30" />
        <span className="text-[9px] text-mystic-mint/45 ml-2 font-sans select-none">AI-COMPILED SANDBOX</span>
      </div>

      {/* Terminal Logs (Typing visual) */}
      <div className="flex-1 flex flex-col gap-1.5 overflow-hidden">
        {lines.map((line, idx) => (
          <div 
            key={idx} 
            className={`transition-all duration-300 leading-normal ${
              line.type === 'cmd' 
                ? 'text-white' 
                : line.type === 'sys' 
                  ? 'text-mystic-mint/65' 
                  : line.type === 'code' 
                    ? 'text-forsythia pl-2 border-l border-forsythia/30' 
                    : 'text-[#D9E8E2] font-semibold'
            }`}
          >
            {line.type === 'cmd' ? '$ ' : ''}{line.text}
          </div>
        ))}
        {/* Blinking cursor */}
        <div className="flex items-center gap-0.5">
          <span className="w-1.5 h-3 bg-forsythia animate-pulse" />
        </div>
      </div>
    </div>
  );
}
