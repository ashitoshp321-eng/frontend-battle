import React, { useRef, useEffect } from 'react';

function Hero() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = canvas.parentElement.clientWidth);
    let height = (canvas.height = canvas.parentElement.clientHeight || 750);

    // Dynamic resize handler
    const handleResize = () => {
      if (canvas && canvas.parentElement) {
        width = canvas.width = canvas.parentElement.clientWidth;
        height = canvas.height = canvas.parentElement.clientHeight || 750;
      }
    };
    window.addEventListener('resize', handleResize);

    // Particle nodes
    const particles = [];
    const particleCount = 75;
    const colors = ['#FFC801', '#FF9932', '#D9E8E2', '#114C5A'];
    const mouse = { x: null, y: null, radius: 160 };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    // Generate random nodes
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        size: Math.random() * 2 + 1,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }

    // Animation frames loop
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Render grid gridlines in background
      ctx.strokeStyle = 'rgba(241, 246, 244, 0.015)';
      ctx.lineWidth = 1;
      const gridSize = 45;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      particles.forEach((p, idx) => {
        p.x += p.vx;
        p.y += p.vy;

        // Bounce triggers on borders
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // Interactive mouse force
        if (mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < mouse.radius) {
            const force = (mouse.radius - dist) / mouse.radius;
            // Push particles away gently
            p.x -= (dx / dist) * force * 1.5;
            p.y -= (dy / dist) * force * 1.5;
          }
        }

        // Draw particle node
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        // Node connections
        for (let j = idx + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 110) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(217, 232, 226, ${0.12 * (1 - dist / 110)})`;
            ctx.lineWidth = 0.55;
            ctx.stroke();
          }
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  console.log('[RENDER] Hero rendered (should only run once on load)');

  const stats = [
    { value: '1.4M+', label: 'Runs Per Second', color: 'text-forsythia' },
    { value: '< 80ms', label: 'Self-Heal Time', color: 'text-deep-saffron' },
    { value: '99.99%', label: 'Uptime SLA Guarantee', color: 'text-white' },
    { value: '0MB', label: 'Data Retention Footprint', color: 'text-mystic-mint' }
  ];

  return (
    <section 
      id="hero" 
      className="relative min-h-[90vh] flex flex-col justify-center items-center pt-32 pb-16 md:py-40 overflow-hidden"
    >
      {/* Canvas Element for 60fps Network Background */}
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 w-full h-full -z-10 pointer-events-none opacity-45"
      />
      
      {/* Dynamic Gradients */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] glow-spot-teal -z-20 pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[600px] h-[600px] glow-spot-saffron -z-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 text-center flex flex-col items-center relative z-10">
        
        {/* Floating Tag Header */}
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-forsythia/25 bg-forsythia/5 mb-6 animate-pulse-slow">
          <span className="w-1.5 h-1.5 rounded-full bg-forsythia" />
          <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-forsythia">
            AI-Powered Enterprise Ingestion
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-mono font-bold tracking-tight text-white max-w-5xl leading-[1.08] mb-6">
          Connect, Structure, & <span className="text-transparent bg-clip-text bg-gradient-to-r from-forsythia via-deep-saffron to-[#D9E8E2]">Self-Heal</span> Data Streams
        </h1>

        {/* Subheadline */}
        <p className="text-base sm:text-lg md:text-xl text-mystic-mint/70 max-w-3xl leading-relaxed mb-10 font-sans">
          Deploy high-speed database pipelines and schema compilers in secure VPCs. NexusFlow detects anomalies, heals stream drifts, and formats records in real-time.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto mb-16">
          <a
            href="#pricing"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-forsythia text-oceanic-noir font-mono text-xs font-bold uppercase tracking-wider hover:bg-white hover:scale-[1.03] transition-all duration-200 shadow-lg shadow-forsythia/15 text-center cursor-pointer btn-premium"
          >
            Launch Console Free
          </a>
          <a
            href="#features"
            className="w-full sm:w-auto px-8 py-4 rounded-full border border-mystic-mint/20 text-mystic-mint hover:border-white hover:bg-white/5 font-mono text-xs font-bold uppercase tracking-wider transition-all duration-200 text-center cursor-pointer"
          >
            Explore Capabilities
          </a>
        </div>

        {/* Floating Code Sandbox Visualization mockup */}
        <div className="w-full max-w-4xl rounded-2xl glass-panel p-2 shadow-2xl relative mb-20 animate-float">
          <div className="rounded-xl overflow-hidden bg-[#0A1116] border border-glass-border/30 p-4 font-mono text-left text-xs text-mystic-mint/80 flex flex-col md:flex-row items-stretch justify-between gap-6">
            
            {/* Terminal Window Mockup */}
            <div className="flex-1 flex flex-col justify-between">
              <div className="flex items-center gap-1.5 pb-3 border-b border-glass-border/30 mb-3">
                <span className="w-2.5 h-2.5 rounded-full bg-deep-saffron" />
                <span className="w-2.5 h-2.5 rounded-full bg-forsythia" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#114C5A]" />
                <span className="text-[10px] text-mystic-mint/40 ml-2 font-sans select-none">AI PIPELINE COMPILER</span>
              </div>
              <div className="space-y-1.5 font-mono text-[10px] leading-normal text-mystic-mint/60">
                <p className="text-white">$ nexusflow start --cluster=us-east-1</p>
                <p className="text-[#D9E8E2]">[OK] Connected with Snowflake Warehouse [VPC Peered]</p>
                <p className="text-forsythia">[DRIP] Raw log ingestion: "GET /api/v1/auth?user_id=830219&status=200..."</p>
                <p className="text-white">compiling self-healing transform lambda...</p>
                <p className="text-deep-saffron">[ALERT] Schema drift: string field 'user_id' cast to integer</p>
                <p className="text-white">[RESOLVED] Executing compiler mapping successfully [0.08s]</p>
              </div>
            </div>
            
            {/* Live active indicator list */}
            <div className="md:w-64 border-t md:border-t-0 md:border-l border-glass-border/30 pt-4 md:pt-0 md:pl-6 flex flex-col justify-between gap-3 text-[10px] font-mono">
              <div className="space-y-2">
                <p className="text-white font-bold uppercase tracking-wider font-sans text-xs">Sandbox Engine</p>
                <div className="flex items-center justify-between">
                  <span>Engine status:</span>
                  <span className="text-forsythia font-bold">READY</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>RAM isolation:</span>
                  <span className="text-[#D9E8E2]">SECURE [VOLATILE]</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Compiler latency:</span>
                  <span className="text-forsythia font-bold">&lt; 0.12ms</span>
                </div>
              </div>
              
              <div className="bg-oceanic-noir-dark/50 p-2.5 rounded-lg border border-glass-border">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-forsythia rounded-full animate-ping" />
                  <span className="text-white font-bold text-[9px] uppercase">Active Live Ingestion</span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Statistics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 w-full border-t border-glass-border/30 pt-16">
          {stats.map((s, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <span className={`text-3xl md:text-5xl font-mono font-extrabold tracking-tight ${s.color}`}>
                {s.value}
              </span>
              <span className="text-xs font-sans text-mystic-mint/65 mt-2 font-medium">
                {s.label}
              </span>
            </div>
          ))}
        </div>

        {/* Compliance / Security Badges */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-6 opacity-35">
          <span className="font-mono text-[9px] font-bold uppercase tracking-widest px-3 py-1 rounded border border-white/20">SOC-2 TYPE II</span>
          <span className="font-mono text-[9px] font-bold uppercase tracking-widest px-3 py-1 rounded border border-white/20">GDPR COMPLIANT</span>
          <span className="font-mono text-[9px] font-bold uppercase tracking-widest px-3 py-1 rounded border border-white/20">HIPAA SECURE</span>
          <span className="font-mono text-[9px] font-bold uppercase tracking-widest px-3 py-1 rounded border border-white/20">ISO 27001</span>
        </div>

      </div>
    </section>
  );
}

export default React.memo(Hero);
