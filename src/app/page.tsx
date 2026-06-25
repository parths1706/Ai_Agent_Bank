'use client';

import { useState, useMemo } from 'react';
import { Search, ChevronDown } from 'lucide-react';
import { agents } from '@/data/agents';
import { AgentTable } from '@/components/AgentTable';
import { ThemeToggle } from '@/components/ThemeToggle';

type DifficultyFilter = 'All' | 'Easy' | 'Medium' | 'Hard';

const filters: DifficultyFilter[] = ['All', 'Easy', 'Medium', 'Hard'];

function filterPillActiveClass(filter: DifficultyFilter): string {
  switch (filter) {
    case 'All':
      return 'filter-pill-all';
    case 'Easy':
      return 'filter-pill-easy';
    case 'Medium':
      return 'filter-pill-medium';
    case 'Hard':
      return 'filter-pill-hard';
  }
}

export default function Home() {
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState<DifficultyFilter>('All');
  const [selectedDomain, setSelectedDomain] = useState<string>('All');

  const uniqueDomains = useMemo(() => {
    const domains = Array.from(new Set(agents.map((agent) => agent.domain)));
    const order = [
      'General', 'HR', 'Sales', 'Marketing', 'Finance', 'Content Creation',
      'Data Analysis', 'Health', 'Social Media', 'Stock Market', 'Stock Trading',
      'Support', 'Operations', 'Personal', 'Travel', 'Fitness', 'Education',
      'Research', 'Security'
    ];
    domains.sort((a, b) => {
      const idxA = order.indexOf(a);
      const idxB = order.indexOf(b);
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      if (idxA !== -1) return -1;
      if (idxB !== -1) return 1;
      return a.localeCompare(b);
    });
    return ['All', ...domains];
  }, []);

  const filteredAgents = useMemo(() => {
    const query = search.toLowerCase().trim();
    return agents.filter((agent) => {
      const matchesDifficulty =
        activeFilter === 'All' || agent.difficulty === activeFilter;
      const matchesDomain =
        selectedDomain === 'All' || agent.domain === selectedDomain;
      const matchesSearch =
        !query ||
        agent.name.toLowerCase().includes(query) ||
        agent.useCase.toLowerCase().includes(query) ||
        agent.domain.toLowerCase().includes(query);
      return matchesDifficulty && matchesDomain && matchesSearch;
    });
  }, [search, activeFilter, selectedDomain]);

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Animated background orbs */}
      <div className="orb orb-1" aria-hidden="true" />
      <div className="orb orb-2" aria-hidden="true" />
      <div className="orb orb-3" aria-hidden="true" />

      {/* Main content */}
      <div className="relative z-10 w-full max-w-[94vw] xl:max-w-[1400px] 2xl:max-w-[1536px] mx-auto px-4 sm:px-8 py-8 sm:py-12">
        {/* Header */}
        <header className="flex items-start justify-between mb-8 sm:mb-10 animate-fade-in">
          <div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
              <span className="gradient-text">AI Agent</span>{' '}
              <span className="text-[var(--text-primary)]">Bank</span>
            </h1>
            <p className="mt-2 text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl">
              Your personal library of production-ready AI agents. Browse, copy, and deploy automation workflows built on n8n — no setup friction, just results.
            </p>
          </div>
          <div className="flex-shrink-0 mt-1">
            <ThemeToggle />
          </div>
        </header>

        {/* Search + Filters */}
        <div className="space-y-4 sm:space-y-5 mb-6 sm:mb-8 animate-fade-in-delay-1">
          {/* Search + Dropdown */}
          <div className="flex gap-3 items-center mt-6">
            <div className="search-wrapper">
              <Search size={18} className="search-icon" strokeWidth={2} />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search agents..."
                className="search-input"
                id="agent-search"
              />
            </div>
            
            {/* Domain Dropdown */}
            <div className="relative shrink-0">
              <select
                value={selectedDomain}
                onChange={(e) => setSelectedDomain(e.target.value)}
                className="h-10 px-3 pr-8 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer appearance-none"
              >
                {uniqueDomains.map((domain) => (
                  <option key={domain} value={domain}>
                    {domain === 'All' ? 'All Domains' : domain}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2.5 text-gray-500 dark:text-gray-400">
                <ChevronDown size={14} />
              </div>
            </div>
          </div>

          {/* Level Row */}
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-[var(--text-secondary)] w-16 shrink-0">Level</span>
            <div className="flex gap-2">
              {filters.map((filter) => {
                const isActive = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    className={`filter-pill ${
                      isActive
                        ? `filter-pill-active ${filterPillActiveClass(filter)}`
                        : ''
                    }`}
                    id={`filter-${filter.toLowerCase()}`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Agent count */}
          <div className="mt-4 mb-2">
            <span className="text-sm text-[var(--text-secondary)]">
              <span className="font-semibold text-[var(--text-primary)]">
                {filteredAgents.length}
              </span>{' '}
              agents
            </span>
          </div>
        </div>

        {/* Divider line */}
        <div className="border-b border-gray-100 dark:border-gray-800 mb-6" />

        {/* Table */}
        <div className="animate-fade-in-delay-2">
          <AgentTable agents={filteredAgents} />
        </div>

        {/* Footer */}
        <footer className="mt-12 pb-8 text-center animate-fade-in-delay-3">
          <p className="text-xs text-[var(--text-secondary)] opacity-60">
            © {new Date().getFullYear()} INX — AI Agent Bank
          </p>
        </footer>
      </div>
    </div>
  );
}
