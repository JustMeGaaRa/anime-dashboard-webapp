'use client';

import { useRouter } from 'next/navigation';
import { Link, type LinkProps } from '@fluentui/react-components';

type TextLinkProps = {
  href: string;
  appearance?: LinkProps['appearance'];
  className?: string;
  children: React.ReactNode;
};

/** Fluent's Link, with in-app navigation for a plain click. */
export function TextLink({ href, ...props }: TextLinkProps) {
  const router = useRouter();

  return (
    <Link
      {...props}
      href={href}
      onClick={(e: React.MouseEvent) => {
        // Leave new-tab and new-window clicks to the browser.
        if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        router.push(href);
      }}
    />
  );
}
