'use client';

import { useRouter } from 'next/navigation';
import type { SelectTabData, SelectTabEvent } from '@fluentui/react-components';

/** Makes a Fluent TabList navigate, treating each tab value as a URL. */
export function useTabNavigation(options?: { scroll?: boolean }) {
  const router = useRouter();

  return (event: SelectTabEvent, data: SelectTabData) => {
    const href = data.value as string;
    const { ctrlKey, metaKey } = event as React.MouseEvent;
    if (ctrlKey || metaKey) window.open(href, '_blank', 'noopener');
    else router.push(href, options);
  };
}
