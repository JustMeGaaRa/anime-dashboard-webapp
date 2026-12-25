'use client';

import { useRef, useState } from 'react';
import { useServerInsertedHTML } from 'next/navigation';
import {
  type BrandVariants,
  createDarkTheme,
  createDOMRenderer,
  FluentProvider,
  renderToStyleElements,
  RendererProvider,
  SSRProvider,
  type Theme,
  Toaster,
  tokens,
} from '@fluentui/react-components';
import { TOASTER_ID } from '@/lib/toaster';

// The app's orange as a Fluent brand ramp (10 darkest, 160 lightest).
const brand: BrandVariants = {
  10: '#060201',
  20: '#23100A',
  30: '#3A170B',
  40: '#4E1D0B',
  50: '#63240B',
  60: '#7A2D0C',
  70: '#A63E10',
  80: '#B84815',
  90: '#CA541C',
  100: '#EB6F34',
  110: '#F4814A',
  120: '#F89464',
  130: '#FBA77E',
  140: '#FDBA98',
  150: '#FECDB3',
  160: '#FFE0CF',
};

const darkTheme = createDarkTheme(brand);

// One step up Fluent's own radius ramp (2 / 4 / 8 / 12) for a softer shape language.
const theme: Theme = {
  ...darkTheme,
  // Lighter text steps than the default, for contrast on dark surfaces.
  colorBrandForeground1: brand[110],
  colorBrandForeground2: brand[120],
  colorBrandForegroundLink: brand[110],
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
