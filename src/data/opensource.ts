import type { OpenSourceContribution } from '@/types';

export const contributions: OpenSourceContribution[] = [
  {
    id: 'dotnet-runtime-135355',
    repo: 'dotnet/runtime',
    repoUrl: 'https://github.com/dotnet/runtime/pull/135355',
    contribution: 'PR #135355',
    title: 'Array.GetValue & SetValue overloads taking ReadOnlySpan<int>',
    technology: '.NET Runtime / BCL / Memory',
    description:
      'Modernized core multidimensional array reflection APIs in the Base Class Library (BCL) to accept ReadOnlySpan<int>, eliminating heap allocations for index sequences and aligning reflection APIs with modern, zero-allocation C# idioms.',
    prNumber: '135355',
    status: 'merged',
  },
  {
    id: 'dotnet-roslyn-85898',
    repo: 'dotnet/roslyn',
    repoUrl: 'https://github.com/dotnet/roslyn/pull/85898',
    contribution: 'PR #85898',
    title: 'Predicate version of IOperation.Descendants and DescendantsAndSelf',
    technology: 'Roslyn Compiler Platform / AST',
    description:
      'Enhanced the Roslyn semantic model API by introducing filter predicates during syntax and operation graph traversal, enabling compiler analyzers to prune AST search branches early and drastically reduce analyzer memory footprint.',
    prNumber: '85898',
    status: 'merged',
  },
  {
    id: 'dotnet-efcore-39403',
    repo: 'dotnet/efcore',
    repoUrl: 'https://github.com/dotnet/efcore/pull/39403',
    contribution: 'PR #39403',
    title: 'Introduce scoped DatabaseFacade.UseCommandTimeout',
    technology: 'Entity Framework Core / Data',
    description:
      'Added safe scoped command timeout customization to Entity Framework Core\'s DatabaseFacade, preventing global timeout mutation leaks across concurrent database operations and request scopes.',
    prNumber: '39403',
    status: 'merged',
  },
  {
    id: 'dotnet-runtime-135120',
    repo: 'dotnet/runtime',
    repoUrl: 'https://github.com/dotnet/runtime/pull/135120',
    contribution: 'PR #135120',
    title: 'Expose HashLog2 and ChainLog2 on ZstandardCompressionOptions',
    technology: '.NET Runtime / Compression',
    description:
      'Exposed fine-grained tuning parameters for memory windows and compression speed trade-offs in modern .NET Zstandard compression streams in the core runtime.',
    prNumber: '135120',
    status: 'merged',
  },
  {
    id: 'opentelemetry-contrib-5475',
    repo: 'open-telemetry/opentelemetry-dotnet-contrib',
    repoUrl: 'https://github.com/open-telemetry/opentelemetry-dotnet-contrib/pull/5475',
    contribution: 'PR #5475',
    title: 'Dependency Injection support for EventCounters',
    technology: 'OpenTelemetry / Observability',
    description:
      'Delivered dependency injection lifecycle integration for EventCounters metrics in the .NET OpenTelemetry ecosystem, simplifying metric exporter configuration.',
    prNumber: '5475',
    status: 'merged',
  },
  {
    id: 'aspnetcore-docs-38039',
    repo: 'dotnet/AspNetCore.Docs',
    repoUrl: 'https://github.com/dotnet/AspNetCore.Docs/pull/38039',
    contribution: 'PR #38039',
    title: 'Allow string-literal attributes for union-typed parameters in .NET 11 GA',
    technology: 'ASP.NET Core / .NET 11',
    description:
      'Authored official architectural documentation and code samples for union-typed parameter model binding in ASP.NET Core for the .NET 11 GA milestone.',
    prNumber: '38039',
    status: 'merged',
  },
];

export const githubProfile = {
  username: 'SkyDevLab',
  profileUrl: 'https://github.com/SkyDevLab',
  mergedMicrosoftPRs: 121,
  totalPRs: 196,
  activePRs: 53,
  coreFrameworkRepos: [
    'dotnet/runtime',
    'dotnet/roslyn',
    'dotnet/efcore',
    'dotnet/AspNetCore.Docs',
    'dotnet/docs',
    'open-telemetry',
  ],
  programMemberships: ['GitHub Developer Program'],
  focus: [
    '.NET Runtime',
    'Roslyn Compiler Platform',
    'Entity Framework Core',
    'ASP.NET Core',
    'Autonomous QA Agents',
    'Developer Tools',
  ],
};

export const openSourceCategories = [
  'Core .NET Runtime',
  'Roslyn Compiler Platform',
  'Entity Framework Core',
  'ASP.NET Core',
  'OpenTelemetry',
  'Developer Tools',
] as const;
