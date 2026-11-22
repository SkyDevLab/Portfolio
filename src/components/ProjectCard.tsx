'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import type { Project } from '@/types';

// Unique abstract SVG visuals per project
function ProjectVisualDiagram({ projectId, accentColor }: { projectId: string; accentColor: string }) {
  if (projectId === 'dotnet-autonormalize') {
    return (
      <svg viewBox="0 0 400 220" fill="none" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <rect x="20" y="30" width="105" height="150" rx="4" fill={accentColor} fillOpacity="0.05" stroke={accentColor} strokeOpacity="0.25" strokeWidth="1" />
        <text x="72" y="55" textAnchor="middle" fill={accentColor} fontSize="9" fontFamily="monospace" fontWeight="bold">RAW INPUT</text>
        <line x1="30" y1="65" x2="115" y2="65" stroke={accentColor} strokeOpacity="0.2" />
        <text x="35" y="85" fill={accentColor} fontSize="8" fontFamily="monospace" opacity="0.7">"  User\u0041\u030A "</text>
        <text x="35" y="105" fill={accentColor} fontSize="8" fontFamily="monospace" opacity="0.5">(NFD Comb)</text>
        <text x="35" y="130" fill={accentColor} fontSize="8" fontFamily="monospace" opacity="0.7">"   "</text>
        <text x="35" y="150" fill={accentColor} fontSize="8" fontFamily="monospace" opacity="0.5">(Whitespace)</text>

        {/* Central Normalization Engine */}
        <circle cx="200" cy="105" r="28" fill={accentColor} fillOpacity="0.1" stroke={accentColor} strokeWidth="1.5" />
        <text x="200" y="100" textAnchor="middle" fill={accentColor} fontSize="8" fontFamily="monospace" fontWeight="bold">NORMALIZE</text>
        <text x="200" y="115" textAnchor="middle" fill={accentColor} fontSize="7" fontFamily="monospace" opacity="0.7">Span&lt;char&gt;</text>
        <path d="M125 105 L170 105" stroke={accentColor} strokeOpacity="0.4" strokeWidth="1.5" strokeDasharray="3,2" />
        <path d="M230 105 L275 105" stroke={accentColor} strokeOpacity="0.4" strokeWidth="1.5" strokeDasharray="3,2" />

        {/* Output */}
        <rect x="275" y="30" width="105" height="150" rx="4" fill={accentColor} fillOpacity="0.08" stroke={accentColor} strokeOpacity="0.4" strokeWidth="1" />
        <text x="327" y="55" textAnchor="middle" fill={accentColor} fontSize="9" fontFamily="monospace" fontWeight="bold">CLEAN DATA</text>
        <line x1="285" y1="65" x2="370" y2="65" stroke={accentColor} strokeOpacity="0.2" />
        <text x="290" y="85" fill={accentColor} fontSize="8" fontFamily="monospace" opacity="0.9">"UserÅ"</text>
        <text x="290" y="105" fill={accentColor} fontSize="8" fontFamily="monospace" opacity="0.6">Unicode NFC</text>
        <text x="290" y="130" fill={accentColor} fontSize="8" fontFamily="monospace" opacity="0.9">null</text>
        <text x="290" y="150" fill={accentColor} fontSize="8" fontFamily="monospace" opacity="0.6">Empty Coalesced</text>
      </svg>
    );
  }

  if (projectId === 'bughunt-qa-agent') {
    return (
      <svg viewBox="0 0 400 220" fill="none" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <rect x="20" y="25" width="100" height="45" rx="3" fill={accentColor} fillOpacity="0.08" stroke={accentColor} strokeOpacity="0.3" strokeWidth="1" />
        <text x="70" y="45" textAnchor="middle" fill={accentColor} fontSize="9" fontFamily="monospace" fontWeight="bold">USER STORY</text>
        <text x="70" y="58" textAnchor="middle" fill={accentColor} fontSize="7" fontFamily="monospace" opacity="0.6">Jira / ADO Ticket</text>
        <path d="M120 47 L160 47" stroke={accentColor} strokeOpacity="0.4" strokeWidth="1.5" />

        <rect x="160" y="20" width="140" height="55" rx="4" fill={accentColor} fillOpacity="0.12" stroke={accentColor} strokeWidth="1.5" />
        <text x="230" y="45" textAnchor="middle" fill={accentColor} fontSize="10" fontFamily="monospace" fontWeight="bold">BUGHUNT AGENT</text>
        <text x="230" y="60" textAnchor="middle" fill={accentColor} fontSize="8" fontFamily="monospace" opacity="0.7">Playwright Sandboxed</text>
        <path d="M300 47 L340 47" stroke={accentColor} strokeOpacity="0.4" strokeWidth="1.5" />

        <rect x="340" y="25" width="45" height="45" rx="3" fill={accentColor} fillOpacity="0.08" stroke={accentColor} strokeOpacity="0.3" strokeWidth="1" />
        <text x="362" y="52" textAnchor="middle" fill={accentColor} fontSize="8" fontFamily="monospace">DOM</text>

        {/* Verification Pipeline */}
        <path d="M230 75 L230 115" stroke={accentColor} strokeOpacity="0.3" strokeDasharray="3,2" />
        <rect x="50" y="115" width="300" height="80" rx="4" fill={accentColor} fillOpacity="0.04" stroke={accentColor} strokeOpacity="0.3" strokeWidth="1" />
        <text x="70" y="140" fill={accentColor} fontSize="9" fontFamily="monospace" fontWeight="bold">MULTI-PASS REPRODUCTION PIPELINE</text>
        <text x="70" y="160" fill={accentColor} fontSize="8" fontFamily="monospace" opacity="0.7">✓ Screenshot Evidence Capture (.png)</text>
        <text x="70" y="175" fill={accentColor} fontSize="8" fontFamily="monospace" opacity="0.7">✓ Network Tracing &amp; Console Error Dumps</text>
      </svg>
    );
  }

  if (projectId === 'whyui-browser-debugger') {
    return (
      <svg viewBox="0 0 400 220" fill="none" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <rect x="25" y="25" width="350" height="170" rx="4" fill={accentColor} fillOpacity="0.04" stroke={accentColor} strokeOpacity="0.25" strokeWidth="1" />
        <rect x="25" y="25" width="350" height="24" rx="4" fill={accentColor} fillOpacity="0.08" />
        <circle cx="42" cy="37" r="3" fill={accentColor} fillOpacity="0.5" />
        <circle cx="52" cy="37" r="3" fill={accentColor} fillOpacity="0.3" />
        <circle cx="62" cy="37" r="3" fill={accentColor} fillOpacity="0.3" />
        <text x="200" y="41" textAnchor="middle" fill={accentColor} fontSize="9" fontFamily="monospace">Microsoft Edge (MV3) — Element Inspector</text>

        <rect x="50" y="70" width="120" height="40" rx="3" fill={accentColor} fillOpacity="0.1" stroke={accentColor} strokeWidth="1" />
        <text x="110" y="94" textAnchor="middle" fill={accentColor} fontSize="9" fontFamily="monospace" fontWeight="bold">&lt;button disabled&gt;</text>

        <path d="M170 90 L210 90" stroke={accentColor} strokeWidth="1.5" markerEnd="url(#arrow-whyui)" />
        <rect x="210" y="65" width="145" height="110" rx="3" fill={accentColor} fillOpacity="0.06" stroke={accentColor} strokeOpacity="0.3" strokeWidth="1" />
        <text x="225" y="85" fill={accentColor} fontSize="8" fontFamily="monospace" fontWeight="bold">WHYUI DIAGNOSIS:</text>
        <text x="225" y="105" fill={accentColor} fontSize="7" fontFamily="monospace" opacity="0.8">• z-index overlay by #modal</text>
        <text x="225" y="125" fill={accentColor} fontSize="7" fontFamily="monospace" opacity="0.8">• pointer-events: none on parent</text>
        <text x="225" y="145" fill={accentColor} fontSize="7" fontFamily="monospace" opacity="0.8">• aria-disabled="true" set</text>
        <text x="225" y="165" fill={accentColor} fontSize="7" fontFamily="monospace" opacity="0.8">• Zero external API calls</text>
        <defs>
          <marker id="arrow-whyui" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
            <path d="M0,0 L0,6 L6,3 z" fill={accentColor} />
          </marker>
        </defs>
      </svg>
    );
  }

  if (projectId === 'skyweb-auto-test-generator') {
    return (
      <svg viewBox="0 0 400 220" fill="none" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <rect x="20" y="25" width="160" height="170" rx="4" fill={accentColor} fillOpacity="0.04" stroke={accentColor} strokeOpacity="0.25" strokeWidth="1" />
        <text x="35" y="48" fill={accentColor} fontSize="10" fontFamily="monospace" fontWeight="bold">C# SOURCE (ROSLYN)</text>
        <line x1="35" y1="58" x2="165" y2="58" stroke={accentColor} strokeOpacity="0.2" />
        <text x="35" y="78" fill={accentColor} fontSize="8" fontFamily="monospace" opacity="0.8">public class OrderService</text>
        <text x="35" y="94" fill={accentColor} fontSize="8" fontFamily="monospace" opacity="0.8">{'{'}</text>
        <text x="45" y="110" fill={accentColor} fontSize="8" fontFamily="monospace" opacity="0.6">readonly IRepo _repo;</text>
        <text x="45" y="126" fill={accentColor} fontSize="8" fontFamily="monospace" opacity="0.6">readonly ILogger _log;</text>
        <text x="45" y="142" fill={accentColor} fontSize="8" fontFamily="monospace" opacity="0.8">public Task Process()</text>
        <text x="35" y="158" fill={accentColor} fontSize="8" fontFamily="monospace" opacity="0.8">{'}'}</text>
        
        {/* Center Roslyn Engine */}
        <circle cx="200" cy="110" r="22" fill={accentColor} fillOpacity="0.1" stroke={accentColor} strokeWidth="1.5" />
        <path d="M190 110 L210 110 M205 105 L210 110 L205 115" stroke={accentColor} strokeWidth="1.5" />
        <text x="200" y="140" textAnchor="middle" fill={accentColor} fontSize="7" fontFamily="monospace" fontWeight="bold">ROSLYN</text>

        {/* Right Test Output */}
        <rect x="220" y="25" width="160" height="170" rx="4" fill={accentColor} fillOpacity="0.08" stroke={accentColor} strokeOpacity="0.4" strokeWidth="1" />
        <text x="235" y="48" fill={accentColor} fontSize="10" fontFamily="monospace" fontWeight="bold">NUNIT + MOQ OUTPUT</text>
        <line x1="235" y1="58" x2="365" y2="58" stroke={accentColor} strokeOpacity="0.2" />
        <text x="235" y="78" fill={accentColor} fontSize="8" fontFamily="monospace" opacity="0.9">[TestFixture]</text>
        <text x="235" y="94" fill={accentColor} fontSize="8" fontFamily="monospace" opacity="0.7">Mock&lt;IRepo&gt; _mockRepo;</text>
        <text x="235" y="110" fill={accentColor} fontSize="8" fontFamily="monospace" opacity="0.7">[SetUp] InitMocks()</text>
        <text x="235" y="126" fill={accentColor} fontSize="8" fontFamily="monospace" opacity="0.9">[Test] Process_Valid_Ok()</text>
        <text x="235" y="142" fill={accentColor} fontSize="8" fontFamily="monospace" opacity="0.6">_mockRepo.Verify();</text>
        <text x="235" y="158" fill={accentColor} fontSize="8" fontFamily="monospace" opacity="0.9">Assert.That(result, Is.True);</text>
      </svg>
    );
  }

  if (projectId === 'skywebframework-ecosystem') {
    return (
      <svg viewBox="0 0 400 220" fill="none" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <g>
          <rect x="15" y="20" width="115" height="50" rx="3" fill={accentColor} fillOpacity="0.08" stroke={accentColor} strokeOpacity="0.3" strokeWidth="1" />
          <text x="72" y="40" textAnchor="middle" fill={accentColor} fontSize="9" fontFamily="monospace" fontWeight="bold">.Logging</text>
          <text x="72" y="55" textAnchor="middle" fill={accentColor} fontSize="7" fontFamily="monospace" opacity="0.6">GZip · AutoRotate</text>
        </g>
        <g>
          <rect x="142" y="20" width="115" height="50" rx="3" fill={accentColor} fillOpacity="0.08" stroke={accentColor} strokeOpacity="0.3" strokeWidth="1" />
          <text x="199" y="40" textAnchor="middle" fill={accentColor} fontSize="9" fontFamily="monospace" fontWeight="bold">.Caching</text>
          <text x="199" y="55" textAnchor="middle" fill={accentColor} fontSize="7" fontFamily="monospace" opacity="0.6">L1 Memory · Distributed</text>
        </g>
        <g>
          <rect x="270" y="20" width="115" height="50" rx="3" fill={accentColor} fillOpacity="0.08" stroke={accentColor} strokeOpacity="0.3" strokeWidth="1" />
          <text x="327" y="40" textAnchor="middle" fill={accentColor} fontSize="9" fontFamily="monospace" fontWeight="bold">.DependencyInjection</text>
          <text x="327" y="55" textAnchor="middle" fill={accentColor} fontSize="7" fontFamily="monospace" opacity="0.6">Auto Registration</text>
        </g>

        <path d="M72 70 L72 100 L199 100" stroke={accentColor} strokeOpacity="0.25" strokeDasharray="3,2" />
        <path d="M199 70 L199 100" stroke={accentColor} strokeOpacity="0.25" strokeDasharray="3,2" />
        <path d="M327 70 L327 100 L199 100" stroke={accentColor} strokeOpacity="0.25" strokeDasharray="3,2" />

        <rect x="15" y="100" width="370" height="52" rx="4" fill={accentColor} fillOpacity="0.06" stroke={accentColor} strokeOpacity="0.45" strokeWidth="1.5" />
        <text x="200" y="122" textAnchor="middle" fill={accentColor} fontSize="12" fontFamily="monospace" fontWeight="bold">SkyWebFramework on NuGet</text>
        <text x="200" y="140" textAnchor="middle" fill={accentColor} fontSize="8" fontFamily="monospace" opacity="0.65">Result&lt;T&gt; Models · HealthCheck Middleware · High Performance</text>

        <path d="M200 152 L200 175" stroke={accentColor} strokeOpacity="0.4" strokeWidth="1.5" />
        <rect x="110" y="175" width="180" height="30" rx="3" fill={accentColor} fillOpacity="0.1" stroke={accentColor} strokeOpacity="0.3" strokeWidth="1" />
        <text x="200" y="194" textAnchor="middle" fill={accentColor} fontSize="9" fontFamily="monospace">40% FASTER APP BOOTSTRAP</text>
      </svg>
    );
  }

  if (projectId === 'github-universe') {
    return (
      <svg viewBox="0 0 400 220" fill="none" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <circle cx="200" cy="110" r="26" fill={accentColor} fillOpacity="0.2" stroke={accentColor} strokeWidth="2" />
        <text x="200" y="114" textAnchor="middle" fill={accentColor} fontSize="8" fontFamily="monospace" fontWeight="bold">GITHUB REPO</text>

        {/* Orbit Rings */}
        <ellipse cx="200" cy="110" rx="90" ry="45" stroke={accentColor} strokeOpacity="0.2" strokeWidth="1" strokeDasharray="3,3" />
        <ellipse cx="200" cy="110" rx="150" ry="75" stroke={accentColor} strokeOpacity="0.15" strokeWidth="1" strokeDasharray="4,4" />

        {/* Orbiting Satellites (Merged PRs) */}
        <circle cx="120" cy="90" r="7" fill={accentColor} fillOpacity="0.8" />
        <text x="120" y="75" textAnchor="middle" fill={accentColor} fontSize="7" fontFamily="monospace">PR #121</text>

        <circle cx="280" cy="130" r="6" fill={accentColor} fillOpacity="0.8" />
        <text x="280" y="150" textAnchor="middle" fill={accentColor} fontSize="7" fontFamily="monospace">PR #85898</text>

        <circle cx="330" cy="95" r="5" fill={accentColor} fillOpacity="0.6" />
        <text x="330" y="82" textAnchor="middle" fill={accentColor} fontSize="6" fontFamily="monospace">PR #39403</text>
      </svg>
    );
  }

  if (projectId === 'aieo-website-checker') {
    return (
      <svg viewBox="0 0 400 220" fill="none" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <rect x="30" y="30" width="140" height="160" rx="4" fill={accentColor} fillOpacity="0.05" stroke={accentColor} strokeOpacity="0.3" strokeWidth="1" />
        <text x="100" y="55" textAnchor="middle" fill={accentColor} fontSize="9" fontFamily="monospace" fontWeight="bold">AIEO AUDIT</text>
        <line x1="40" y1="65" x2="160" y2="65" stroke={accentColor} strokeOpacity="0.2" />
        <text x="45" y="85" fill={accentColor} fontSize="8" fontFamily="monospace" opacity="0.8">✓ Schema.org JSON-LD</text>
        <text x="45" y="105" fill={accentColor} fontSize="8" fontFamily="monospace" opacity="0.8">✓ Entity Disambiguation</text>
        <text x="45" y="125" fill={accentColor} fontSize="8" fontFamily="monospace" opacity="0.8">✓ llms.txt Discovery</text>
        <text x="45" y="145" fill={accentColor} fontSize="8" fontFamily="monospace" opacity="0.8">✓ RAG Answer Readiness</text>

        <path d="M170 110 L230 110" stroke={accentColor} strokeWidth="1.5" strokeDasharray="3,2" />

        <rect x="230" y="45" width="140" height="130" rx="4" fill={accentColor} fillOpacity="0.1" stroke={accentColor} strokeOpacity="0.5" strokeWidth="1.5" />
        <text x="300" y="75" textAnchor="middle" fill={accentColor} fontSize="10" fontFamily="monospace" fontWeight="bold">LLM READINESS</text>
        <text x="300" y="105" textAnchor="middle" fill={accentColor} fontSize="24" fontFamily="monospace" fontWeight="black">98/100</text>
        <text x="300" y="130" textAnchor="middle" fill={accentColor} fontSize="8" fontFamily="monospace" opacity="0.7">Perplexity · ChatGPT</text>
        <text x="300" y="145" textAnchor="middle" fill={accentColor} fontSize="8" fontFamily="monospace" opacity="0.7">Claude · Gemini Ready</text>
      </svg>
    );
  }

  if (projectId === 'dark-knight-vs-theme') {
    return (
      <svg viewBox="0 0 400 220" fill="none" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <rect x="25" y="25" width="350" height="170" rx="4" fill="#0b0c10" stroke={accentColor} strokeOpacity="0.4" strokeWidth="1.5" />
        <rect x="25" y="25" width="350" height="24" rx="4" fill={accentColor} fillOpacity="0.15" />
        <text x="200" y="41" textAnchor="middle" fill={accentColor} fontSize="9" fontFamily="monospace">Visual Studio 2022 — Batcave Workstation</text>
        <text x="45" y="75" fill="#45f3ff" fontSize="8" fontFamily="monospace">public record</text>
        <text x="120" y="75" fill="#ffffff" fontSize="8" fontFamily="monospace">BatmobileTelemetry(</text>
        <text x="60" y="95" fill="#45f3ff" fontSize="8" fontFamily="monospace">string</text>
        <text x="100" y="95" fill="#ffd700" fontSize="8" fontFamily="monospace">ArmorStatus,</text>
        <text x="60" y="115" fill="#45f3ff" fontSize="8" fontFamily="monospace">int</text>
        <text x="85" y="115" fill="#ffd700" fontSize="8" fontFamily="monospace">PowerLevels);</text>
        <rect x="250" y="65" width="110" height="70" rx="3" fill={accentColor} fillOpacity="0.1" stroke={accentColor} strokeOpacity="0.3" />
        <text x="305" y="90" textAnchor="middle" fill={accentColor} fontSize="8" fontFamily="monospace">HIGH CONTRAST</text>
        <text x="305" y="110" textAnchor="middle" fill={accentColor} fontSize="7" fontFamily="monospace" opacity="0.7">Zero Eye Strain</text>
      </svg>
    );
  }

  if (projectId === 'pr-doctor') {
    return (
      <svg viewBox="0 0 400 220" fill="none" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <rect x="20" y="20" width="110" height="40" rx="3" fill={accentColor} fillOpacity="0.1" stroke={accentColor} strokeOpacity="0.3" strokeWidth="1" />
        <text x="75" y="45" textAnchor="middle" fill={accentColor} fontSize="10" fontFamily="monospace">GIT COMMIT</text>
        <path d="M130 40 L180 40" stroke={accentColor} strokeOpacity="0.3" strokeWidth="1" strokeDasharray="4,3" />
        <rect x="180" y="20" width="110" height="40" rx="3" fill={accentColor} fillOpacity="0.08" stroke={accentColor} strokeOpacity="0.3" strokeWidth="1" />
        <text x="235" y="45" textAnchor="middle" fill={accentColor} fontSize="10" fontFamily="monospace">PULL REQUEST</text>
        <path d="M235 60 L235 90" stroke={accentColor} strokeOpacity="0.3" strokeWidth="1" strokeDasharray="4,3" />
        <rect x="130" y="90" width="210" height="50" rx="3" fill={accentColor} fillOpacity="0.05" stroke={accentColor} strokeOpacity="0.5" strokeWidth="1.5" />
        <text x="235" y="110" textAnchor="middle" fill={accentColor} fontSize="11" fontFamily="monospace" fontWeight="bold">PR DOCTOR</text>
        <text x="235" y="128" textAnchor="middle" fill={accentColor} fontSize="8" fontFamily="monospace" opacity="0.6">AST &amp; DIFF ANALYSIS</text>
        <path d="M175 140 L80 170" stroke={accentColor} strokeOpacity="0.3" strokeWidth="1" strokeDasharray="3,3" />
        <path d="M235 140 L235 170" stroke={accentColor} strokeOpacity="0.3" strokeWidth="1" strokeDasharray="3,3" />
        <path d="M295 140 L360 170" stroke={accentColor} strokeOpacity="0.3" strokeWidth="1" strokeDasharray="3,3" />
        <rect x="20" y="170" width="110" height="32" rx="2" fill={accentColor} fillOpacity="0.06" stroke={accentColor} strokeOpacity="0.2" strokeWidth="1" />
        <text x="75" y="190" textAnchor="middle" fill={accentColor} fontSize="8" fontFamily="monospace" opacity="0.8">COMPLEXITY</text>
        <rect x="175" y="170" width="110" height="32" rx="2" fill={accentColor} fillOpacity="0.06" stroke={accentColor} strokeOpacity="0.2" strokeWidth="1" />
        <text x="230" y="190" textAnchor="middle" fill={accentColor} fontSize="8" fontFamily="monospace" opacity="0.8">ANTI-PATTERNS</text>
        <rect x="310" y="170" width="80" height="32" rx="2" fill={accentColor} fillOpacity="0.06" stroke={accentColor} strokeOpacity="0.2" strokeWidth="1" />
        <text x="350" y="190" textAnchor="middle" fill={accentColor} fontSize="8" fontFamily="monospace" opacity="0.8">COVERAGE</text>
      </svg>
    );
  }

  // GravitySafeCodePaste (Default fallback)
  return (
    <svg viewBox="0 0 400 220" fill="none" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="70" width="100" height="80" rx="3" fill={accentColor} fillOpacity="0.06" stroke={accentColor} strokeOpacity="0.25" strokeWidth="1" />
      <text x="70" y="105" textAnchor="middle" fill={accentColor} fontSize="9" fontFamily="monospace">PLAINTEXT</text>
      <text x="70" y="120" textAnchor="middle" fill={accentColor} fontSize="8" fontFamily="monospace" opacity="0.5">SNIPPET</text>
      <path d="M120 110 L170 110" stroke={accentColor} strokeOpacity="0.4" strokeWidth="1" strokeDasharray="3,2" />
      <rect x="170" y="60" width="80" height="100" rx="4" fill={accentColor} fillOpacity="0.1" stroke={accentColor} strokeOpacity="0.6" strokeWidth="1.5" />
      <text x="210" y="105" textAnchor="middle" fill={accentColor} fontSize="9" fontFamily="monospace">AES-GCM</text>
      <text x="210" y="120" textAnchor="middle" fill={accentColor} fontSize="8" fontFamily="monospace" opacity="0.5">ENCRYPT</text>
      <path d="M250 110 L310 110" stroke={accentColor} strokeOpacity="0.4" strokeWidth="1" strokeDasharray="3,2" />
      <rect x="310" y="70" width="80" height="80" rx="3" fill={accentColor} fillOpacity="0.06" stroke={accentColor} strokeOpacity="0.25" strokeWidth="1" />
      <text x="350" y="105" textAnchor="middle" fill={accentColor} fontSize="9" fontFamily="monospace">URL</text>
      <text x="350" y="120" textAnchor="middle" fill={accentColor} fontSize="8" fontFamily="monospace" opacity="0.5">FRAGMENT #KEY</text>
      <path d="M210 60 L210 30 L280 30" stroke={accentColor} strokeOpacity="0.2" strokeWidth="1" strokeDasharray="2,3" />
      <text x="310" y="26" fill={accentColor} fontSize="7" fontFamily="monospace" opacity="0.5">KEY (ZERO KNOWLEDGE)</text>
      <path d="M350 150 L350 185" stroke={accentColor} strokeOpacity="0.3" strokeWidth="1" strokeDasharray="3,2" />
      <text x="350" y="200" textAnchor="middle" fill={accentColor} fontSize="8" fontFamily="monospace" opacity="0.5">SERVER SEES ∅</text>
    </svg>
  );
}

interface ProjectCardProps {
  project: Project;
  index: number;
  onOpenCaseStudy: (project: Project) => void;
}

export default function ProjectCard({ project, index, onOpenCaseStudy }: ProjectCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-10% 0px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.08, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="group relative border border-nearblack/[0.08] hover:border-nearblack/20 transition-all duration-500 bg-linen hover:shadow-xl hover:shadow-nearblack/[0.04] flex flex-col justify-between"
    >
      {/* Visual area */}
      <div>
        <div className="relative h-56 md:h-64 overflow-hidden bg-white/60 border-b border-nearblack/[0.06] flex items-center justify-center p-6">
          <motion.div
            className="w-full h-full"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            <ProjectVisualDiagram projectId={project.id} accentColor={project.accentColor} />
          </motion.div>

          {/* Number badge */}
          <div className="absolute top-5 left-5 font-mono text-[11px] tracking-[0.1em] text-nearblack/30 font-semibold">
            {project.number}
          </div>
        </div>

        {/* Content */}
        <div className="p-7">
          <div className="font-mono text-[9px] tracking-[0.15em] text-nearblack/45 mb-3 uppercase">
            {project.category}
          </div>
          <h3 className="text-2xl md:text-3xl font-black tracking-tight text-nearblack mb-4 group-hover:text-accent transition-colors duration-300">
            {project.title}
          </h3>
          <p className="text-nearblack/65 text-sm leading-relaxed mb-6">
            {project.shortDescription}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-8">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 bg-nearblack/[0.04] border border-nearblack/[0.05] font-mono text-[9px] tracking-[0.06em] text-nearblack/60 uppercase"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Links Footer */}
      <div className="px-7 pb-7 pt-2 flex items-center gap-4 flex-wrap border-t border-nearblack/[0.05]">
        {project.links
          .filter((l) => l.type !== 'case-study')
          .map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link flex items-center gap-1.5 font-mono text-[10px] tracking-[0.1em] text-nearblack/60 hover:text-nearblack uppercase transition-colors duration-200"
            >
              <span>{link.label}</span>
              <ExternalLink size={10} className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform duration-200" />
            </a>
          ))}

        <button
          onClick={() => onOpenCaseStudy(project)}
          className="ml-auto flex items-center gap-2 text-nearblack/60 hover:text-nearblack font-mono text-[10px] tracking-[0.1em] uppercase transition-colors duration-200 group/cs font-medium"
        >
          <span>CASE STUDY</span>
          <ArrowUpRight size={12} className="group-hover/cs:translate-x-0.5 group-hover/cs:-translate-y-0.5 transition-transform duration-200" />
        </button>
      </div>

      {/* Hover accent line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"
        style={{ backgroundColor: project.accentColor }}
      />
    </motion.div>
  );
}
