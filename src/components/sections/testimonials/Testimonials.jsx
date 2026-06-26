import React from 'react';

const TIER_1_TESTIMONIALS = [
  {
    id: 'test-1',
    name: 'Sarah Jenkins',
    role: 'Head of Data Engineering',
    company: 'CloudMetrics',
    rating: 5,
    quote: 'NexusFlow cut down our log parsing pipeline development time by 90%. The AI schema builder handles format changes automatically without code breaks.'
  },
  {
    id: 'test-2',
    name: 'Alex Rivera',
    role: 'VP of Engineering',
    company: 'Veloce Systems',
    rating: 5,
    quote: 'The self-healing data drift detection is a lifesaver. It automatically corrected a schema break on our high-volume production tables in under 0.08s.'
  },
  {
    id: 'test-3',
    name: 'Liam Chen',
    role: 'Principal Architect',
    company: 'DataSpire Group',
    rating: 5,
    quote: 'We pipe over 5 billion events daily. NexusFlow has scaled effortlessly without a single line bottleneck. The developer experience is world-class.'
  }
];

const TIER_2_TESTIMONIALS = [
  {
    id: 'test-4',
    name: 'Michael Sterling',
    role: 'CISO',
    company: 'Securitas Tech',
    rating: 5,
    quote: 'Security was our primary blocker. NexusFlow is fully SOC-2 compliant and runs our pipelines in isolated sandboxes with zero data retention.'
  },
  {
    id: 'test-5',
    name: 'Diana Prince',
    role: 'Chief Architect',
    company: 'Enterprise Labs',
    rating: 5,
    quote: 'We replaced thousands of lines of brittle, manual Python Cron scripts with visual NexusFlow pipelines. Maintenance is now basically zero.'
  },
  {
    id: 'test-6',
    name: 'Marcus Vance',
    role: 'Director of Platform Operations',
    company: 'HyperScale Corp',
    rating: 5,
    quote: 'The dynamic regional pricing switcher is fantastic. Procurement for our international branches was incredibly simple to coordinate.'
  }
];

// Reusable Testimonial Card
const TestimonialCard = React.memo(({ name, role, company, rating, quote }) => {
  return (
    <article className="w-[380px] shrink-0 p-6 rounded-2xl glass-panel flex flex-col justify-between select-none">
      <div>
        {/* Rating Stars */}
        <div className="flex gap-1 mb-4" aria-label={`Rated ${rating} out of 5 stars`}>
          {[...Array(rating)].map((_, i) => (
            <svg 
              key={i} 
              className="w-4 h-4 text-forsythia fill-forsythia" 
              viewBox="0 0 20 20"
              aria-hidden="true"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>
        
        <p className="text-sm text-mystic-mint/90 font-sans italic leading-relaxed mb-6">
          "{quote}"
        </p>
      </div>

      {/* User details */}
      <div className="flex items-center gap-3 border-t border-glass-border/40 pt-4">
        {/* Mock Avatar placeholder (using high contrast Initials) */}
        <div className="w-10 h-10 rounded-full bg-nocturnal-expedition flex items-center justify-center font-mono text-xs font-bold text-forsythia border border-glass-border">
          {name.split(' ').map(n => n[0]).join('')}
        </div>
        
        <div>
          <h4 className="text-sm font-mono font-bold text-white leading-tight">
            {name}
          </h4>
          <p className="text-[11px] text-mystic-mint/55 font-sans mt-0.5">
            {role} • <span className="text-forsythia/80 font-mono">{company}</span>
          </p>
        </div>
      </div>
    </article>
  );
});

TestimonialCard.displayName = 'TestimonialCard';

function Testimonials() {
  console.log('[RENDER] Testimonials rendered (should only run once on load)');

  return (
    <section 
      id="testimonials" 
      className="py-20 md:py-32 relative overflow-hidden border-t border-glass-border"
    >
      {/* Background radial glow */}
      <div className="absolute left-1/4 bottom-1/4 w-[600px] h-[600px] glow-spot-teal -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 mb-16">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-mystic-mint/25 bg-mystic-mint/5 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-mystic-mint" />
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-mystic-mint">
              Trusted Globally
            </span>
          </div>
          
          <h2 className="text-3xl md:text-5xl font-mono font-bold tracking-tight text-white mb-4">
            Validated by Data Teams at Speed
          </h2>
          
          <p className="text-mystic-mint/70 text-base md:text-lg font-sans max-w-xl mx-auto">
            See how scaling platforms and enterprise architectures use our automated agent pipelines to keep streams moving.
          </p>
        </div>
      </div>

      {/* Marquee Row 1 (Scrolling Left) */}
      <div className="w-full overflow-hidden flex flex-col gap-6" aria-label="Customer reviews slider">
        <div className="flex w-max relative group">
          {/* Double items for seamless scroll loop */}
          <div className="flex gap-6 pr-6 animate-[marquee_40s_linear_infinite] group-hover:[animation-play-state:paused]">
            {TIER_1_TESTIMONIALS.map((t) => (
              <TestimonialCard key={t.id} {...t} />
            ))}
          </div>
          <div className="flex gap-6 pr-6 animate-[marquee_40s_linear_infinite] group-hover:[animation-play-state:paused]" aria-hidden="true">
            {TIER_1_TESTIMONIALS.map((t) => (
              <TestimonialCard key={`${t.id}-dup`} {...t} />
            ))}
          </div>
        </div>

        {/* Marquee Row 2 (Scrolling Right) */}
        <div className="flex w-max relative group">
          <div className="flex gap-6 pr-6 animate-[marquee-reverse_40s_linear_infinite] group-hover:[animation-play-state:paused]">
            {TIER_2_TESTIMONIALS.map((t) => (
              <TestimonialCard key={t.id} {...t} />
            ))}
          </div>
          <div className="flex gap-6 pr-6 animate-[marquee-reverse_40s_linear_infinite] group-hover:[animation-play-state:paused]" aria-hidden="true">
            {TIER_2_TESTIMONIALS.map((t) => (
              <TestimonialCard key={`${t.id}-dup`} {...t} />
            ))}
          </div>
        </div>
      </div>
      
      {/* Logos slider / static bar to verify enterprise trust */}
      <div className="max-w-6xl mx-auto px-6 md:px-8 mt-20 border-t border-glass-border/30 pt-12 flex flex-wrap items-center justify-around gap-8 opacity-40 grayscale contrast-125">
        <span className="font-mono text-sm tracking-widest text-white uppercase font-extrabold select-none">CLOUDMETRICS</span>
        <span className="font-mono text-sm tracking-widest text-white uppercase font-extrabold select-none">VELOCE</span>
        <span className="font-mono text-sm tracking-widest text-white uppercase font-extrabold select-none">DATASPIRE</span>
        <span className="font-mono text-sm tracking-widest text-white uppercase font-extrabold select-none">SECURITAS</span>
        <span className="font-mono text-sm tracking-widest text-white uppercase font-extrabold select-none">HYPERSCALE</span>
      </div>
    </section>
  );
}

export default React.memo(Testimonials);
