'use client';

import { makeStyles, tokens } from '@fluentui/react-components';

export const useLayoutStyles = makeStyles({
  page: {
    maxWidth: '1320px',
    margin: '0 auto',
    padding: `${tokens.spacingVerticalXXL} ${tokens.spacingHorizontalXXL} 96px`,
  },
  section: {
    marginBottom: '56px',
    '@media (max-width: 700px)': { marginBottom: '48px' },
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(min(400px, 100%), 1fr))',
    gap: tokens.spacingHorizontalL,
    '@media (max-width: 600px)': {
      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
      gap: tokens.spacingHorizontalM,
    },
  },
  rowCard: {
    display: 'flex',
    flexDirection: 'column',
    flexShrink: 0,
    width: '410px',
    // Two poster cards and a peek of the third.
    '@media (max-width: 600px)': { width: '44%' },
    scrollSnapAlign: 'start',
  },
  pageHead: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: tokens.spacingVerticalS,
    marginBottom: tokens.spacingVerticalXXL,
  },
  textLink: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: tokens.spacingHorizontalS,
    minHeight: '44px',
    color: tokens.colorBrandForegroundLink,
    textDecorationLine: 'none',
    ':hover': { textDecorationLine: 'underline' },
  },
  muted: {
    color: tokens.colorNeutralForeground3,
  },
});
