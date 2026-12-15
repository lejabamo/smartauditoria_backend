import React from 'react';
import '@testing-library/jest-dom';
import { vi } from 'vitest';

// Evita EMFILE en Windows al impedir que Vitest abra los ~5,000 módulos del barrel @mui/icons-material
vi.mock('@mui/icons-material', () => {
  const iconCache = new Map<string, React.FC<any>>();
  return new Proxy(
    { __esModule: true },
    {
      has: (_target, prop) => typeof prop === 'string' && prop !== 'then',
      get: (_target, prop: string | symbol) => {
        if (prop === '__esModule') return true;
        if (typeof prop !== 'string' || prop === 'then') return undefined;
        if (!iconCache.has(prop)) {
          const MockIcon: React.FC<any> = (props) =>
            React.createElement('span', { 'data-testid': `mui-icon-${prop}`, ...props });
          MockIcon.displayName = prop;
          iconCache.set(prop, MockIcon);
        }
        return iconCache.get(prop);
      },
    }
  );
});
