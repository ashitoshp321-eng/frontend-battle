import React, { useState } from 'react';

const FAQ_ITEMS = [
  {
    id: 'faq-1',
    question: 'How does the self-healing data pipeline handle schema changes?',
    answer: 'Our AI engine scans incoming stream payloads against target database schemas. If field drift (e.g. integer to string) or new columns are detected, it invokes an isolated code sandbox to safely map or cast data structures in under 80ms, preventing pipeline halts.'
  },
  {
    id: 'faq-2',
    question: 'What warehouses and database layers do you integrate with?',
    answer: 'We support native integrations with Snowflake, Databricks, Google BigQuery, PostgreSQL, MySQL, ClickHouse, and AWS S3. Connections are secured using dedicated VPC peering, SSH tunnels, or IAM role delegation with zero raw data storage retention.'
  },
  {
    id: 'faq-3',
    question: 'Is raw enterprise data stored on NexusFlow servers?',
    answer: 'No. NexusFlow runs a zero-retention architecture. Payloads are processed in-flight inside volatile sandboxed RAM cells. Once a stream transaction is validated and loaded into your target warehouse, the records are completely wiped from our infrastructure.'
  },
  {
    id: 'faq-4',
    question: 'How does the regional pricing multiplier work?',
    answer: 'We compute prices dynamically based on a regional purchasing parity matrix. When switching between USD, EUR, and INR, rates are scaled by regional indices rather than flat conversions, with annual discounts calculated on-the-fly.'
  },
  {
    id: 'faq-5',
    question: 'Can we deploy NexusFlow in our own private cloud?',
    answer: 'Yes. Enterprise subscribers can run NexusFlow within private VPC nodes (AWS, Azure, GCP). This includes self-hosted sandbox clusters, custom network routing, and dedicated single-tenant AI models.'
  }
];

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  console.log(`[RENDER] FAQ rendered (Open FAQ Item: ${openIndex})`);

  return (
    <section 
      id="faq" 
      className="py-20 md:py-32 relative border-t border-glass-border bg-oceanic-noir/10 scroll-mt-20"
    >
      {/* Background glow decorator */}
      <div className="absolute right-1/4 top-1/4 w-[400px] h-[400px] glow-spot-yellow -z-10 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-forsythia/25 bg-forsythia/5 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-forsythia" />
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-forsythia">
              Documentation & FAQ
            </span>
          </div>
          
          <h2 className="text-3xl md:text-5xl font-mono font-bold tracking-tight text-white mb-4">
            Frequently Answered Questions
          </h2>
          
          <p className="text-mystic-mint/70 text-base md:text-lg font-sans">
            Have questions about integrations, pipeline mechanics, compliance, or billing? We have answers.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4" role="presentation">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div 
                key={item.id} 
                className={`rounded-2xl glass-panel p-5 md:p-6 transition-all duration-300 ${
                  isOpen 
                    ? 'border-forsythia/50 bg-oceanic-noir-light/10' 
                    : 'border-glass-border hover:border-mystic-mint/20'
                }`}
              >
                <h3>
                  <button
                    id={`faq-btn-${item.id}`}
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    className="w-full flex items-center justify-between gap-4 text-left font-mono font-bold text-white text-base md:text-lg hover:text-forsythia focus-visible:outline-2 focus-visible:outline-forsythia cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <span 
                      className={`w-6 h-6 rounded-full bg-oceanic-noir-dark/80 border border-glass-border flex items-center justify-center shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 border-forsythia/50 text-forsythia' : 'text-mystic-mint'
                      }`}
                      aria-hidden="true"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                      </svg>
                    </span>
                  </button>
                </h3>

                {/* Smooth Expandable Panel using CSS Grid Transition */}
                <div
                  id={`faq-panel-${item.id}`}
                  role="region"
                  aria-labelledby={`faq-btn-${item.id}`}
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100 mt-4' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="text-sm md:text-base text-mystic-mint/75 font-sans leading-relaxed border-t border-glass-border/30 pt-4">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default React.memo(FAQ);
