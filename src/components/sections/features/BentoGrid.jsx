import React from 'react';
import { 
  VisualIngestion, 
  VisualPipelines, 
  VisualIntegrations, 
  VisualSandbox 
} from './FeatureVisuals';

export const FEATURES_DATA = [
  {
    id: 'ingestion',
    title: 'Intelligent Data Ingestion',
    description: 'Structure logs, database tables, and raw files on-the-fly. NexusFlow detects schema fields, maps formats, and streams clean data without writing custom parsing scripts.',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
      </svg>
    ),
    visual: <VisualIngestion />,
    cols: 'col-span-12 md:col-span-7'
  },
  {
    id: 'self-healing',
    title: 'Self-Healing Data Streams',
    description: 'Ensure pipeline uptime. The AI model detects failures or field drift in stream payloads, automatically self-correcting schemas and alerting downstream handlers.',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    visual: <VisualPipelines />,
    cols: 'col-span-12 md:col-span-5'
  },
  {
    id: 'integrations',
    title: 'Sovereign Connectors',
    description: 'Integrate directly with Snowflake, Databricks, PostgreSQL, and modern data layers in one click, using secure isolation and zero storage retention policies.',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
      </svg>
    ),
    visual: <VisualIntegrations />,
    cols: 'col-span-12 md:col-span-5'
  },
  {
    id: 'sandbox',
    title: 'Autonomous Code Sandbox',
    description: 'Execute custom data transformations securely. Our compiler writes, compiles, and benchmarks Javascript sandboxes in real-time to compute mappings with sub-millisecond latencies.',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    visual: <VisualSandbox />,
    cols: 'col-span-12 md:col-span-7'
  }
];

function BentoGrid({ activeIndex, setActiveIndex }) {
  return (
    <div className="grid grid-cols-12 gap-6 md:gap-8 auto-rows-fr">
      {FEATURES_DATA.map((feat, idx) => {
        const isActive = activeIndex === idx;
        return (
          <div
            key={feat.id}
            onMouseEnter={() => setActiveIndex(idx)}
            onClick={() => setActiveIndex(idx)}
            className={`${feat.cols} rounded-2xl glass-panel p-6 md:p-8 flex flex-col justify-between transition-all duration-300 transform hover:-translate-y-1 cursor-pointer group relative overflow-hidden ${
              isActive 
                ? 'border-forsythia/60 bg-oceanic-noir-light/20 shadow-[0_0_30px_rgba(255,200,1,0.06)]' 
                : 'hover:border-mystic-mint/30'
            }`}
          >
            {/* Soft background glow on active card */}
            <div 
              className={`absolute inset-0 bg-gradient-to-br from-nocturnal-expedition/10 to-transparent opacity-0 transition-opacity duration-300 -z-10 ${
                isActive ? 'opacity-100' : ''
              }`} 
            />

            <div>
              <div className="flex items-center gap-3.5 mb-4">
                <div className={`p-2.5 rounded-lg border transition-colors duration-200 ${
                  isActive 
                    ? 'bg-forsythia/15 border-forsythia text-forsythia' 
                    : 'bg-oceanic-noir-dark border-glass-border text-mystic-mint group-hover:text-white'
                }`}>
                  {feat.icon}
                </div>
                <h3 className="text-lg md:text-xl font-mono font-bold text-white group-hover:text-forsythia transition-colors duration-200">
                  {feat.title}
                </h3>
              </div>
              <p className="text-sm md:text-base text-mystic-mint/75 font-sans leading-relaxed mb-6">
                {feat.description}
              </p>
            </div>
            
            <div className="mt-auto">
              {feat.visual}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default BentoGrid;
