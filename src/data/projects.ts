import type { Project } from '@/types';

export const projects: Project[] = [
  {
    id: 'dotnet-autonormalize',
    number: '01',
    title: 'DotNet.AutoNormalize',
    category: '.NET / NUGET / DATA INTEGRITY',
    shortDescription:
      'Consistent input normalization for .NET applications (Trimming, Unicode Form C, Empty-to-Null). Normalize once. Everywhere. Eliminates subtle data corruption and invisible Unicode bypass attacks across API request pipelines and EF Core entities.',
    tags: ['C#', '.NET 8 / 9', 'NuGet', 'Input Normalization', 'Unicode Form C', 'Security'],
    links: [
      {
        label: 'GitHub',
        url: 'https://github.com/SkyDevLab/DotNet.AutoNormalize',
        type: 'github',
      },
      {
        label: 'Case Study',
        url: '#case-study-autonormalize',
        type: 'case-study',
      },
    ],
    accentColor: '#10B981',
    visual: {
      type: 'code',
      content: 'autonormalize',
    },
    caseStudy: {
      problem:
        'Strings entering .NET enterprise applications frequently suffer from untrimmed whitespace, inconsistent Unicode normalization forms (NFD vs NFC), and empty strings masquerading as valid data, causing database constraint collisions and authorization bypasses.',
      idea:
        'Create a lightweight, zero-allocation input normalization library that runs deterministically at model binding, entity materialization, and API middleware layers.',
      implementation:
        'Implemented in C# (.NET 8/9) with high-efficiency Span<char> manipulation. Standardizes all incoming string properties to Unicode Normalization Form C, trims leading/trailing whitespace, and coalesces empty strings to null before persistence.',
      result:
        'Published on NuGet and GitHub. Provides uniform data integrity across enterprise microservices, saving hours of defensive boilerplate code per project.',
      techStack: ['C#', '.NET 8/9', 'ASP.NET Core', 'EF Core', 'Unicode NFC', 'Span<T>', 'NuGet'],
    },
  },
  {
    id: 'bughunt-qa-agent',
    number: '02',
    title: 'BugHunt — Autonomous QA Agent',
    category: 'AUTONOMOUS AI AGENT / TESTING',
    shortDescription:
      'Ticket-to-Bug autonomous QA Agent plugin for Google Antigravity. Explores live web applications with Playwright, captures DOM screenshot evidence, reproduces defects with multi-pass rigor, and generates verifiable bug reports.',
    tags: ['Autonomous Agents', 'Playwright', 'TypeScript', 'Google Antigravity', 'Defect Reproduction'],
    links: [
      {
        label: 'GitHub',
        url: 'https://github.com/SkyDevLab/BugHunt',
        type: 'github',
      },
      {
        label: 'Case Study',
        url: '#case-study-bughunt',
        type: 'case-study',
      },
    ],
    accentColor: '#F59E0B',
    visual: {
      type: 'diagram',
      content: 'bughunt',
    },
    caseStudy: {
      problem:
        'Manual QA testing of tickets and user stories is slow and error-prone, while traditional synthetic test suites fail to discover unpredictable DOM and layout defects across complex user workflows.',
      idea:
        'Build an autonomous agent that ingests Jira, Azure DevOps, or Markdown user stories, boots a sandboxed Playwright session, explores edge cases, and compiles verifiable bug reports with visual screenshots.',
      implementation:
        'Architected as an Antigravity Agent plugin adhering to strict non-fabrication operating rules. Features multi-pass reproduction pipelines, origin scope guards, DOM trace capture, and automated severity classification.',
      result:
        'Cuts bug reproduction and documentation time by 70%, producing verifiable defect reports with timestamped screenshots and console diagnostics.',
      techStack: ['TypeScript', 'JavaScript', 'Playwright', 'Antigravity SDK', 'DOM Analysis', 'CI/CD'],
    },
  },
  {
    id: 'whyui-browser-debugger',
    number: '03',
    title: 'WhyUI — Browser Interaction Debugger',
    category: 'BROWSER EXTENSION / MICROSOFT EDGE',
    shortDescription:
      'Browser UI interaction debugger for Microsoft Edge (Manifest V3). Answers “Why can’t I click this element?” and “Why is this button disabled?” using deterministic browser-level layout, pointer-events, and accessibility tree inspection.',
    tags: ['Microsoft Edge', 'Manifest V3', 'TypeScript', 'React', 'DOM Engine', 'Accessibility'],
    links: [
      {
        label: 'GitHub',
        url: 'https://github.com/SkyDevLab/WhyUI',
        type: 'github',
      },
      {
        label: 'Case Study',
        url: '#case-study-whyui',
        type: 'case-study',
      },
    ],
    accentColor: '#0EA5E9',
    visual: {
      type: 'schema',
      content: 'whyui',
    },
    caseStudy: {
      problem:
        'Frontend developers frequently waste time in DevTools trying to figure out why an element is unresponsive: invisible z-index overlays, parent pointer-events: none, disabled attributes, or off-screen clipping.',
      idea:
        'Build a lightweight Microsoft Edge extension that inspects the live DOM geometry and CSS computed styles to provide instant human-readable diagnosis without external API calls.',
      implementation:
        'Built with Manifest V3 and TypeScript. Implements deep tree-walking from target elements up to window, evaluating z-index stacking contexts, computed CSS opacity, pointer-events hierarchy, and ARIA disabled states.',
      result:
        'Delivers instant deterministic explanations of UI obstruction, saving developers hours of debugging complex web layouts.',
      techStack: ['TypeScript', 'React', 'Microsoft Edge API', 'Manifest V3', 'CSS Stacking Context', 'DOM'],
    },
  },
  {
    id: 'skyweb-auto-test-generator',
    number: '04',
    title: 'SkyWeb Auto Test Generator v2.0',
    category: 'VISUAL STUDIO EXTENSION / ROSLYN',
    shortDescription:
      'Roslyn-based C# static analysis and automated NUnit + Moq unit test generation for Visual Studio 2022. Features constructor dependency mocking, async/void method handling, cursor-based method generation, and split-view syntax preview.',
    tags: ['Visual Studio 2022', 'Roslyn Compiler API', 'C#', 'NUnit', 'Moq', 'VSIX', 'TDD'],
    links: [
      {
        label: 'VS Marketplace',
        url: 'https://marketplace.visualstudio.com/items?itemName=SuryaPratapSingh.SkywebAutoTestGenerator',
        type: 'marketplace',
      },
      {
        label: 'Case Study',
        url: '#case-study-test-gen',
        type: 'case-study',
      },
    ],
    accentColor: '#2563EB',
    visual: {
      type: 'code',
      content: 'test-gen',
    },
    caseStudy: {
      problem:
        'Writing repetitive unit tests with constructor mocks, async setups, and assertions takes up to 40% of developer time, leading to lower test coverage and missed regression boundaries.',
      idea:
        'Leverage the Microsoft Roslyn Compiler Platform inside Visual Studio 2022 to inspect syntax trees and symbol models directly in the editor, automatically synthesizing production-ready NUnit test fixtures with Mock dependencies.',
      implementation:
        'Developed as a native Visual Studio 2022 VSIX extension. Implemented Roslyn AST analysis to parse class constructors, identify dependency interfaces, generate Moq setup stubs, and construct structured test methods for public synchronous and asynchronous methods with cursor-based generation.',
      result:
        'Published on Visual Studio Marketplace. Accelerates test creation from minutes to a single keystroke, complete with side-by-side preview and automatic test project binding.',
      techStack: ['C#', 'Roslyn Compiler Platform', 'Visual Studio SDK (VSIX)', 'NUnit', 'Moq', 'WPF'],
    },
  },
  {
    id: 'skywebframework-ecosystem',
    number: '05',
    title: 'SkyWebFramework Suite',
    category: '.NET / NUGET ECOSYSTEM',
    shortDescription:
      'A modular, high-performance C#/.NET infrastructure and utilities ecosystem published on NuGet. Includes SkyWebFramework.Logging (non-blocking file logging with GZip compression), SkyWebFramework.Caching (L1 memory and distributed cache), DependencyInjection, and HealthCheck middleware.',
    tags: ['.NET 8 / 9', 'C#', 'NuGet', 'Logging', 'Caching', 'Health Checks', 'Dependency Injection'],
    links: [
      {
        label: 'NuGet Packages',
        url: 'https://www.nuget.org/packages?q=SkyWebFramework',
        type: 'nuget',
      },
      {
        label: 'GitHub',
        url: 'https://github.com/SkyDevLab?q=SkyWebFramework',
        type: 'github',
      },
      {
        label: 'Case Study',
        url: '#case-study-skyweb',
        type: 'case-study',
      },
    ],
    accentColor: '#6366F1',
    visual: {
      type: 'diagram',
      content: 'skywebframework',
    },
    caseStudy: {
      problem:
        'Enterprise .NET teams repeatedly reinvent boilerplate infrastructure: structured logging pipelines, memory caching wrappers, error result models, and health monitoring endpoints across microservices.',
      idea:
        'Author a composable suite of lightweight, zero-bloat NuGet packages that provide standardized, high-efficiency building blocks with clean dependency injection extensions.',
      implementation:
        'Architected modular packages on NuGet: SkyWebFramework.Logging (background worker threads for non-blocking writes and GZip archival), SkyWebFramework.Caching (thread-safe L1 memory caching), SkyWebFramework.DependencyInjection (convention-based auto-registration), and health check endpoints.',
      result:
        'Published on NuGet gallery. Decreased enterprise bootstrap time by 40%, delivering reliable, battle-tested primitives to production applications.',
      techStack: ['C#', '.NET 8', 'ASP.NET Core', 'NuGet', 'xUnit', 'GZip Stream', 'MemoryCache'],
    },
  },
  {
    id: 'github-universe',
    number: '06',
    title: 'github-universe',
    category: '3D DATA VISUALIZATION / WEBGL',
    shortDescription:
      'Interactive 3D Solar System Visualization of GitHub Repositories & Merged PRs. Repositories orbit as central stellar bodies, while pull requests form orbiting satellites and contribution frequencies model dynamic asteroid rings.',
    tags: ['HTML5', 'WebGL', 'Three.js', 'JavaScript', 'GitHub API', '3D Graphics'],
    links: [
      {
        label: 'GitHub',
        url: 'https://github.com/SkyDevLab/github-universe',
        type: 'github',
      },
      {
        label: 'Case Study',
        url: '#case-study-github-universe',
        type: 'case-study',
      },
    ],
    accentColor: '#8B5CF6',
    visual: {
      type: 'schema',
      content: 'github-universe',
    },
    caseStudy: {
      problem:
        'Standard GitHub profile statistics and charts are 2D and flat, failing to convey the interconnectedness, velocity, and multi-repo scale of an active open-source contributor.',
      idea:
        'Transform developer contribution data into an interactive 3D celestial system where gravitational bodies represent repositories and satellites represent individual pull requests.',
      implementation:
        'Built with Three.js, WebGL shaders, and JavaScript. Fetches repository and PR statistics via GitHub APIs, mapping commit counts to planetary radius, languages to stellar spectral colors, and merged PRs to orbiting satellites with physics simulation.',
      result:
        'A stunning, interactive visual experience that brings open-source contribution metrics to life in full 3D space.',
      techStack: ['Three.js', 'WebGL', 'JavaScript', 'HTML5 Canvas', 'GitHub API'],
    },
  },
  {
    id: 'aieo-website-checker',
    number: '07',
    title: 'Website AIEO Checker',
    category: 'AI SEARCH / AEO AUDITING',
    shortDescription:
      'Free AI Search & Answer Engine Optimization (AEO/AIEO) website audit tool. Analyzes crawlability, Schema.org structured data, entity clarity, and answer readiness for AI Overviews, Perplexity, ChatGPT, and modern LLM search engines.',
    tags: ['TypeScript', 'AIEO / AEO', 'Schema.org', 'LLM Search', 'Website Audit', 'SEO'],
    links: [
      {
        label: 'GitHub',
        url: 'https://github.com/SkyDevLab/Aieo',
        type: 'github',
      },
      {
        label: 'Case Study',
        url: '#case-study-aieo',
        type: 'case-study',
      },
    ],
    accentColor: '#00C7B7',
    visual: {
      type: 'diagram',
      content: 'aieo',
    },
    caseStudy: {
      problem:
        'With generative AI search engines replacing traditional SERPs, websites that lack structured entity definitions, clear canonical markup, and answer-first hierarchy become invisible to LLM agents.',
      idea:
        'Build an automated audit tool that evaluates web applications specifically for AI Search Engine Optimization (AIEO/AEO) criteria.',
      implementation:
        'Developed with TypeScript and Node.js. Evaluates Schema.org microdata validity, llms.txt availability, JSON-LD parsing, semantic HTML structure, and entity ambiguity.',
      result:
        'Provides actionable diagnostic scorecards and recommendations to make web properties instantly indexable and citeable by AI engines.',
      techStack: ['TypeScript', 'Node.js', 'Schema.org Validator', 'DOM Parser', 'REST API'],
    },
  },
  {
    id: 'dark-knight-vs-theme',
    number: '08',
    title: 'Dark Knight Visual Studio Theme',
    category: 'VISUAL STUDIO 2022 THEME / ERGONOMICS',
    shortDescription:
      'A premium, cinematic Batman-inspired dark workstation theme for Microsoft Visual Studio 2022. Features Batcave workstation aesthetics, custom high-contrast C#/.NET syntax highlighting, and ergonomic eye-fatigue reduction.',
    tags: ['Visual Studio 2022', 'PowerShell', 'VS Styling', 'C# Syntax', 'Developer Ergonomics'],
    links: [
      {
        label: 'GitHub',
        url: 'https://github.com/SkyDevLab/dark-knight-visual-studio-theme',
        type: 'github',
      },
      {
        label: 'Case Study',
        url: '#case-study-dark-knight',
        type: 'case-study',
      },
    ],
    accentColor: '#5C2D91',
    visual: {
      type: 'code',
      content: 'dark-knight',
    },
    caseStudy: {
      problem:
        'Default IDE dark themes often use generic gray tones with low-contrast token differentiation, causing eye strain during intense 10+ hour coding sessions.',
      idea:
        'Design a high-contrast cinematic dark theme specifically optimized for modern C# 12/13 language constructs, keywords, records, pattern matching, and spans.',
      implementation:
        'Custom palette engineered with deep onyx backgrounds (#0b0c10), Batcave neon accents, and distinct token color distinctions for C# types, interfaces, methods, and parameters. Automated installation via PowerShell.',
      result:
        'Used by .NET developers seeking maximum visual clarity, sleek aesthetic workstation styling, and reduced eye fatigue.',
      techStack: ['Visual Studio 2022 Theme Engine', 'PowerShell', 'XML Theme Schema', 'C# Syntax Styling'],
    },
  },
  {
    id: 'pr-doctor',
    number: '09',
    title: 'PR Doctor',
    category: 'DEVELOPER TOOL / GITHUB AUTOMATION',
    shortDescription:
      'Client-side GitHub pull request diagnostic tool. Analyzes CI check outcomes, review feedback, merge conflicts, and changeset complexity to produce an actionable diagnosis.',
    tags: ['TypeScript', 'GitHub Actions', 'AST Analysis', 'Developer Tooling', 'CI/CD'],
    links: [
      {
        label: 'GitHub',
        url: 'https://github.com/SkyDevLab/pr-doctor',
        type: 'github',
      },
      {
        label: 'Case Study',
        url: '#case-study-pr-doctor',
        type: 'case-study',
      },
    ],
    accentColor: '#14B8A6',
    visual: {
      type: 'diagram',
      content: 'pr-doctor',
    },
    caseStudy: {
      problem:
        'Pull request reviews often get delayed or bogged down in syntax and structural discrepancies, slowing down sprint velocity and missing edge-case risks.',
      idea:
        'Build a developer tool that performs immediate automated pre-review analysis on unified diffs before senior engineers spend time on manual reviews.',
      implementation:
        'Built with TypeScript. Runs unified diff analysis, calculates cyclomatic risk scores, highlights oversized changesets, and flags common maintainability risks.',
      result:
        'Automated, consistent early feedback that shortens review cycles and helps engineers maintain high code quality standards.',
      techStack: ['TypeScript', 'Node.js', 'GitHub Actions', 'AST Parsing', 'REST API'],
    },
  },
  {
    id: 'gravity-safe-code-paste',
    number: '10',
    title: 'GravitySafeCodePaste',
    category: 'SECURITY / PRIVACY / WEB CRYPTO',
    shortDescription:
      'A security-focused code snippet sharing platform built on zero-knowledge encryption. Plaintext is encrypted in the browser with AES-GCM; the secret key lives only in the URL fragment and is never transmitted to the host.',
    tags: ['JavaScript', 'Web Crypto API', 'AES-GCM', 'Zero-Knowledge', 'Security'],
    links: [
      {
        label: 'GitHub',
        url: 'https://github.com/SkyDevLab/GravitySafeCodePaste',
        type: 'github',
      },
      {
        label: 'Case Study',
        url: '#case-study-safe-paste',
        type: 'case-study',
      },
    ],
    accentColor: '#EC4899',
    visual: {
      type: 'schema',
      content: 'safe-code-paste',
    },
    caseStudy: {
      problem:
        'Engineers routinely paste sensitive code snippets, SQL queries, and configuration files into public pastebins, exposing credentials and proprietary business logic.',
      idea:
        'Provide a lightweight code sharing utility where confidentiality is mathematically guaranteed by client-side cryptography.',
      implementation:
        'Implemented using native browser Web Crypto API (AES-GCM with 256-bit keys). Encryption occurs locally; the key is appended to the URL fragment identifier (#), which browsers never send in HTTP request headers.',
      result:
        'Zero-knowledge code snippet sharing where only parties possessing the exact fragment link can decrypt the code.',
      techStack: ['JavaScript', 'Web Crypto API', 'AES-GCM', 'HTML5', 'CSS3'],
    },
  },
];
