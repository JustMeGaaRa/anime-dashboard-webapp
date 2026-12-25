'use client';

import Link from 'next/link';
import { makeStyles, mergeClasses, tokens } from '@fluentui/react-components';

const useStyles = makeStyles({
  list: {
    display: 'flex',
    gap: tokens.spacingHorizontalS,
    overflowX: 'auto',
    scrollbarWidth: 'none',
    listStyleType: 'none',
    margin: 0,
    padding: tokens.spacingVerticalXXS,
  },
  link: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    minHeight: '44px',
    padding: `0 ${tokens.spacingHorizontalM}`,
    whiteSpace: 'nowrap',
    textDecorationLine: 'none',
    color: tokens.colorNeutralForeground2,
    fontSize: tokens.fontSizeBase300,
    borderRadius: tokens.borderRadiusMedium,
    ':hover': { color: tokens.colorNeutralForeground2Hover },
    ':hover:active': { color: tokens.colorNeutralForeground2Pressed },
    ':focus-visible': {
      outline: `${tokens.strokeWidthThick} solid ${tokens.colorStrokeFocus2}`,
      outlineOffset: '-2px',
    },
  },
  // Site navigation: an underline previews on hover and marks the current page.
  bar: {
    '::after': {
      content: '""',
      position: 'absolute',
      left: tokens.spacingHorizontalM,
      right: tokens.spacingHorizontalM,
      bottom: 0,
      height: tokens.strokeWidthThicker,
      borderRadius: tokens.borderRadiusCircular,
    },
    ':hover::after': { backgroundColor: tokens.colorNeutralStroke1Hover },
    ':hover:active::after': { backgroundColor: tokens.colorNeutralStroke1Pressed },
  },
  barCurrent: {
    color: tokens.colorNeutralForeground1,
    fontWeight: tokens.fontWeightSemibold,
    ':hover': { color: tokens.colorNeutralForeground1Hover },
    ':hover:active': { color: tokens.colorNeutralForeground1Pressed },
    '::after': { backgroundColor: tokens.colorCompoundBrandStroke },
    ':hover::after': { backgroundColor: tokens.colorCompoundBrandStrokeHover },
    ':hover:active::after': { backgroundColor: tokens.colorCompoundBrandStrokePressed },
  },
  // View filters: pills, matching the filters on the dashboard.
  pill: {
    borderRadius: tokens.borderRadiusCircular,
    ':hover': { backgroundColor: tokens.colorSubtleBackgroundHover },
    ':hover:active': { backgroundColor: tokens.colorSubtleBackgroundPressed },
  },
  pillCurrent: {
    backgroundColor: tokens.colorNeutralBackground1Selected,
    color: tokens.colorNeutralForeground1,
    fontWeight: tokens.fontWeightSemibold,
    ':hover': {
      backgroundColor: tokens.colorNeutralBackground1Hover,
      color: tokens.colorNeutralForeground1Hover,
    },
    ':hover:active': {
      backgroundColor: tokens.colorNeutralBackground1Pressed,
      color: tokens.colorNeutralForeground1Pressed,
    },
  },
});

interface NavLinksProps {
  label: string;
  items: { href: string; label: string }[];
  current: string;
  variant?: 'bar' | 'pill';
  /** Set to false to keep the scroll position when the link only changes a filter. */
  scroll?: boolean;
  className?: string;
}

export function NavLinks({ label, items, current, variant = 'bar', scroll, className }: NavLinksProps) {
  const styles = useStyles();

  return (
    <nav aria-label={label} className={className}>
      <ul className={styles.list}>
        {items.map((item) => {
          const isCurrent = item.href === current;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                scroll={scroll}
                aria-current={isCurrent ? 'page' : undefined}
                className={mergeClasses(
                  styles.link,
                  variant === 'pill' ? styles.pill : styles.bar,
                  isCurrent && (variant === 'pill' ? styles.pillCurrent : styles.barCurrent),
                )}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
