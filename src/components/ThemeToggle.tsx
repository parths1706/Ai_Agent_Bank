'use client';

import { useTheme } from 'next-themes';
import { Sun, Moon, Monitor } from 'lucide-react';
import { useEffect, useState } from 'react';

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <div className="theme-toggle-container">
        <div className="theme-toggle-track">
          <div className="theme-toggle-option">
            <Monitor size={14} />
          </div>
          <div className="theme-toggle-option">
            <Sun size={14} />
          </div>
          <div className="theme-toggle-option">
            <Moon size={14} />
          </div>
        </div>
      </div>
    );
  }

  const options = [
    { value: 'system', icon: Monitor, label: 'System' },
    { value: 'light', icon: Sun, label: 'Light' },
    { value: 'dark', icon: Moon, label: 'Dark' },
  ] as const;

  const activeIndex = options.findIndex((o) => o.value === theme);

  return (
    <div className="theme-toggle-container">
      <div className="theme-toggle-track">
        {/* Sliding indicator */}
        <div
          className="theme-toggle-indicator"
          style={{ transform: `translateX(${activeIndex * 100}%)` }}
        />
        {options.map((opt) => {
          const Icon = opt.icon;
          const isActive = theme === opt.value;
          return (
            <button
              key={opt.value}
              onClick={() => setTheme(opt.value)}
              className={`theme-toggle-option ${isActive ? 'active' : ''}`}
              aria-label={`Switch to ${opt.label} theme`}
              title={opt.label}
            >
              <Icon size={14} strokeWidth={2.5} />
            </button>
          );
        })}
      </div>
    </div>
  );
}
