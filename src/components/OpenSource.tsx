'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight, GitPullRequest, Star, CheckCircle2, GitMerge, Cpu, Layers } from 'lucide-react';
import { contributions, githubProfile, openSourceCategories } from '@/data/opensource';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function OpenSource() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-10% 0px' });

  return (
    <section id="opensource" className="py-28 md:py-40 bg-nearblack relative overflow-hidden">
      {/* Background ambient pattern */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(rgba(37, 99, 235, 0.05) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />

      <div ref={ref} className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 relative">
        {/* Section Header */}
        <div className="mb-16 md:mb-20">
          <div className="flex items-center gap-4 mb-5">
            <div className="h-px w-8 bg-white/20" />
            <span className="font-mono text-[10px] tracking-[0.2em] text-white/40 uppercase">
              Open Source &amp; Ecosystem Ledger
            </span>
          </div>

          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: '110%' }}
              animate={isInView ? { y: 0 } : {}}
              transition={{ delay: 0.1, duration: 0.9, ease: EASE }}
              className="text-[11vw] md:text-[7.5vw] lg:text-[6.5vw] font-black tracking-[-0.04em] leading-[0.9] text-white"
            >
              MICROSOFT &amp; .NET
            </motion.h2>
          </div>
          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: '110%' }}
              animate={isInView ? { y: 0 } : {}}
              transition={{ delay: 0.22, duration: 0.9, ease: EASE }}
              className="text-[11vw] md:text-[7.5vw] lg:text-[6.5vw] font-black tracking-[-0.04em] leading-[0.9] text-white/20 italic"
            >
              CONTRIBUTIONS.
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8, ease: EASE }}
            className="mt-8 max-w-3xl text-white/60 text-base md:text-lg leading-relaxed font-light"
          >
            Actively contributing to foundational layers of the <strong className="text-white font-medium">Microsoft &amp; .NET Foundation</strong> ecosystem. Over <strong className="text-accent font-semibold">121+ merged pull requests</strong> spanning <code className="font-mono text-accent text-sm">dotnet/runtime</code>, <code className="font-mono text-accent text-sm">dotnet/roslyn</code>, <code className="font-mono text-accent text-sm">dotnet/efcore</code>, and core architecture specifications.
          </motion.p>
        </div>

        {/* ─── Metric Stat Counters Bar ─── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.45, duration: 0.7, ease: EASE }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14"
        >
          <div className="p-5 border border-white/10 bg-white/[0.02] flex flex-col justify-between">
            <div className="flex items-center gap-2 text-accent font-mono text-[10px] tracking-widest uppercase mb-2">
              <GitMerge size={13} />
              <span>MERGED MICROSOFT</span>
            </div>
            <div className="text-3xl md:text-4xl font-black text-white tracking-tight">121+</div>
            <div className="text-white/40 text-xs mt-1">Reviewed &amp; landed PRs</div>
          </div>

          <div className="p-5 border border-white/10 bg-white/[0.02] flex flex-col justify-between">
            <div className="flex items-center gap-2 text-accent font-mono text-[10px] tracking-widest uppercase mb-2">
              <Cpu size={13} />
              <span>CORE RUNTIME &amp; BCL</span>
            </div>
            <div className="text-3xl md:text-4xl font-black text-white tracking-tight">dotnet/*</div>
            <div className="text-white/40 text-xs mt-1">runtime, roslyn, efcore</div>
          </div>

          <div className="p-5 border border-white/10 bg-white/[0.02] flex flex-col justify-between">
            <div className="flex items-center gap-2 text-accent font-mono text-[10px] tracking-widest uppercase mb-2">
              <GitPullRequest size={13} />
              <span>TOTAL PRs AUTHORED</span>
            </div>
            <div className="text-3xl md:text-4xl font-black text-white tracking-tight">196</div>
            <div className="text-white/40 text-xs mt-1">Across open source</div>
          </div>

          <div className="p-5 border border-white/10 bg-white/[0.02] flex flex-col justify-between">
            <div className="flex items-center gap-2 text-accent font-mono text-[10px] tracking-widest uppercase mb-2">
              <Layers size={13} />
              <span>ACTIVE / IN-FLIGHT</span>
            </div>
            <div className="text-3xl md:text-4xl font-black text-white tracking-tight">53</div>
            <div className="text-white/40 text-xs mt-1">Open contributions</div>
          </div>
        </motion.div>

        {/* Categories row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.7, ease: EASE }}
          className="flex flex-wrap gap-2 mb-14"
        >
          {openSourceCategories.map((cat) => (
            <span
              key={cat}
              className="px-4 py-2 border border-white/10 font-mono text-[10px] tracking-[0.12em] text-white/50 uppercase bg-white/[0.02]"
            >
              {cat}
            </span>
          ))}
        </motion.div>

        {/* ─── Ranked High-Impact Microsoft PR Cards (2x3 Grid) ─── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {contributions.map((pr, index) => (
            <motion.div
              key={pr.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + index * 0.1, duration: 0.8, ease: EASE }}
              className="group relative border border-white/10 hover:border-accent/50 bg-white/[0.02] hover:bg-white/[0.04] transition-all duration-500 p-7 flex flex-col justify-between"
            >
              <div>
                {/* Status Badges */}
                <div className="flex items-center justify-between gap-3 mb-5 pb-3 border-b border-white/[0.06]">
                  <div className="flex items-center gap-2 px-2.5 py-1 bg-green-500/10 border border-green-500/20 font-mono text-[9px] tracking-[0.1em] text-green-400 uppercase rounded">
                    <CheckCircle2 size={11} className="text-green-400" />
                    <span>MERGED</span>
                  </div>

                  <div className="flex items-center gap-1.5 font-mono text-[10px] tracking-wider text-green-400 font-medium">
                    <span>✓ VERIFIED</span>
                  </div>
                </div>

                {/* Repository & PR ID */}
                <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.08em] text-accent font-semibold mb-3">
                  <GitPullRequest size={13} />
                  <span>{pr.repo} · {pr.contribution}</span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold tracking-tight text-white mb-3 group-hover:text-accent transition-colors duration-300">
                  {pr.title || pr.description}
                </h3>

                {/* Description */}
                <p className="text-white/60 text-xs md:text-sm leading-relaxed mb-6 font-light">
                  {pr.description}
                </p>
              </div>

              {/* Card Footer with Link */}
              <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.08em] text-white/40 uppercase">
                  {pr.technology}
                </span>

                <a
                  href={pr.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.1em] text-accent hover:text-white uppercase transition-colors duration-200 group/link"
                >
                  <span>VIEW PR</span>
                  <ArrowUpRight size={12} className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform duration-200" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* GitHub Developer Program Member & PR Ledger Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.7, ease: EASE }}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border border-white/10 bg-white/[0.02] p-6 sm:p-8"
        >
          <div className="flex items-center gap-4">
            <div className="p-3 bg-accent/10 border border-accent/20 rounded">
              <Star size={20} className="text-accent" />
            </div>
            <div>
              <div className="text-white font-semibold text-base">Microsoft MVP · GitHub Developer Program &amp; Microsoft Contributor</div>
              <div className="font-mono text-xs text-white/50 mt-0.5">
                121+ merged PRs across <span className="text-white/80">dotnet/runtime</span>, <span className="text-white/80">dotnet/roslyn</span>, <span className="text-white/80">dotnet/efcore</span>, &amp; <span className="text-white/80">dotnet/AspNetCore.Docs</span>
              </div>
            </div>
          </div>

          <a
            href="https://github.com/pulls?q=is%3Apr+author%3ASkyDevLab+is%3Amerged"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 border border-white/20 text-white font-mono text-xs tracking-[0.12em] uppercase hover:bg-white/10 transition-colors duration-300"
          >
            <span>VIEW ALL 121+ MERGED PRS</span>
            <ArrowUpRight size={13} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
