'use client';

import { useRef, useState } from 'react';
import { useServerInsertedHTML } from 'next/navigation';
import {
  createDOMRenderer,
  FluentProvider,
  renderToStyleElements,
  RendererProvider,
  SSRProvider,
  Toaster,
  tokens,
  webDarkTheme,
} from '@fluentui/react-components';
import { TOASTER_ID } from '@/lib/toaster';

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
          theme={webDarkTheme}
          style={{ minHeight: '100vh', backgroundColor: tokens.colorNeutralBackground2 }}
        >
          {children}
          <Toaster toasterId={TOASTER_ID} position="bottom" />
        </FluentProvider>
      </SSRProvider>
    </RendererProvider>
  );
}
