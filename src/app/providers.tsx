'use client';

import { useRef, useState } from 'react';
import { useServerInsertedHTML } from 'next/navigation';
import {
  createDOMRenderer,
  FluentProvider,
  renderToStyleElements,
  RendererProvider,
  SSRProvider,
  type Theme,
  Toaster,
  tokens,
  webDarkTheme,
} from '@fluentui/react-components';
import { TOASTER_ID } from '@/lib/toaster';

// One step up Fluent's own radius ramp (2 / 4 / 8 / 12) for a softer shape language.
const theme: Theme = {
  ...webDarkTheme,
  borderRadiusSmall: '4px',
  borderRadiusMedium: '8px',
  borderRadiusLarge: '12px',
  borderRadiusXLarge: '12px',
};

export function Providers({ children }: { children: React.ReactNode }) {
  const [renderer] = useState(() => createDOMRenderer());
  const didRenderRef = useRef(false);

  // Emit the styles collected during SSR so the first paint is already themed.
  useServerInsertedHTML(() => {
    if (didRenderRef.current) return;
    didRenderRef.current = true;
    return <>{renderToStyleElements(renderer)}</>;
  });

  return (
    <RendererProvider renderer={renderer}>
      <SSRProvider>
        <FluentProvider
          theme={theme}
          style={{ minHeight: '100vh', backgroundColor: tokens.colorNeutralBackground3 }}
        >
          {children}
          <Toaster toasterId={TOASTER_ID} position="bottom" />
        </FluentProvider>
      </SSRProvider>
    </RendererProvider>
  );
}
