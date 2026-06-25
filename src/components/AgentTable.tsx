'use client';

import { type AIAgent } from '@/data/agents';
import { ArrowRight } from 'lucide-react';

interface AgentTableProps {
  agents: AIAgent[];
}

function PlatformBadge({ platform }: { platform: AIAgent['platform'] }) {
  const styles = 'bg-blue-600 text-white border border-blue-700 font-semibold shadow-sm shadow-blue-500/15 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800/60';

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs ${styles}`}
    >
      {platform}
    </span>
  );
}

function DifficultyBadge({ difficulty }: { difficulty: AIAgent['difficulty'] }) {
  const styles = {
    Easy: 'bg-emerald-600 text-white border border-emerald-700 font-semibold shadow-sm shadow-emerald-500/15 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/60',
    Medium:
      'bg-amber-600 text-white border border-amber-700 font-semibold shadow-sm shadow-amber-500/15 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/60',
    Hard: 'bg-rose-600 text-white border border-rose-700 font-semibold shadow-sm shadow-rose-500/15 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800/60',
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs ${styles[difficulty]}`}
    >
      {difficulty}
    </span>
  );
}

function difficultyBorderColor(difficulty: AIAgent['difficulty']) {
  switch (difficulty) {
    case 'Easy':
      return 'group-hover/row:border-l-emerald-500';
    case 'Medium':
      return 'group-hover/row:border-l-amber-500';
    case 'Hard':
      return 'group-hover/row:border-l-rose-500';
  }
}

export function AgentTable({ agents }: AgentTableProps) {


  if (agents.length === 0) {
    return (
      <div className="table-container">
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="mb-4 text-5xl opacity-30">🔍</div>
          <p className="text-lg font-medium text-[var(--text-primary)]">
            No agents found
          </p>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Try adjusting your search or filters
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Desktop Table */}
      <div className="table-container hidden md:block">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="table-header-row">
                <th className="table-header-cell w-[110px] border-l-4 border-l-transparent">Platform</th>
                <th className="table-header-cell w-[120px]">Difficulty</th>
                <th className="table-header-cell w-[150px]">Domain</th>
                <th className="table-header-cell w-[300px]">AI Agent</th>
                <th className="table-header-cell">Use Case</th>
                <th className="table-header-cell w-[90px]">Link</th>
              </tr>
            </thead>
            <tbody>
              {agents.map((agent, index) => (
                <tr
                  key={agent.id}
                  className={`group/row table-row-base ${
                    index % 2 === 0
                      ? 'bg-transparent'
                      : 'bg-[var(--row-stripe)]'
                  }`}
                >
                  <td className={`table-cell-base border-l-4 border-l-transparent transition-all duration-150 ${
                    agent.difficulty === 'Easy'
                      ? 'group-hover/row:border-l-emerald-500'
                      : agent.difficulty === 'Medium'
                      ? 'group-hover/row:border-l-amber-500'
                      : 'group-hover/row:border-l-rose-500'
                  }`}>
                    <PlatformBadge platform={agent.platform} />
                  </td>
                  <td className="table-cell-base">
                    <DifficultyBadge difficulty={agent.difficulty} />
                  </td>
                  <td className="table-cell-base">
                    <span className="text-sm text-[var(--text-secondary)] font-medium">
                      {agent.domain}
                    </span>
                  </td>
                  <td className="table-cell-base">
                    <span className="text-sm font-semibold text-[var(--text-primary)]">
                      {agent.name}
                    </span>
                  </td>
                  <td className="table-cell-base">
                    <span className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {agent.useCase}
                    </span>
                  </td>
                  <td className="table-cell-base">
                    {agent.jsonUrl === '' ? (
                      <span className="text-sm font-semibold text-gray-400 dark:text-gray-600 cursor-not-allowed">
                        Soon
                      </span>
                    ) : (
                      <a
                        href={agent.jsonUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="open-link cursor-pointer text-left border-none bg-transparent outline-none"
                      >
                        Open
                        <ArrowRight
                          size={14}
                          strokeWidth={2.5}
                          className="arrow-icon"
                        />
                      </a>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Cards */}
      <div className="grid grid-cols-1 gap-3 md:hidden">
        {agents.map((agent) => (
          <div
            key={agent.id}
            className={`group/row agent-card border-l-4 ${
              agent.difficulty === 'Easy'
                ? 'border-l-emerald-500/80 dark:border-l-emerald-500/60'
                : agent.difficulty === 'Medium'
                ? 'border-l-amber-500/80 dark:border-l-amber-500/60'
                : 'border-l-rose-500/80 dark:border-l-rose-500/60'
            }`}
          >
            <div className="flex items-center gap-2 mb-3">
              <PlatformBadge platform={agent.platform} />
              <DifficultyBadge difficulty={agent.difficulty} />
              <span className="ml-auto text-xs font-semibold text-[var(--text-secondary)] bg-[var(--row-stripe)] rounded-full px-2.5 py-0.5 border border-[var(--border)]">
                {agent.domain}
              </span>
            </div>

            <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-1.5 leading-snug">
              {agent.name}
            </h3>

            <p className="text-xs leading-relaxed text-[var(--text-secondary)] mb-3">
              {agent.useCase}
            </p>

            {agent.jsonUrl === '' ? (
              <span className="text-xs font-semibold text-gray-400 dark:text-gray-600 cursor-not-allowed">
                Soon
              </span>
            ) : (
              <a
                href={agent.jsonUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="open-link cursor-pointer text-xs text-left border-none bg-transparent outline-none"
              >
                Open workflow
                <ArrowRight
                  size={12}
                  strokeWidth={2.5}
                  className="arrow-icon"
                />
              </a>
            )}
          </div>
        ))}
      </div>


    </>
  );
}
