'use client';

import { useRef } from 'react';
import { Button, makeStyles, mergeClasses, tokens } from '@fluentui/react-components';
import { ChevronLeftRegular, ChevronRightRegular } from '@fluentui/react-icons';

const useStyles = makeStyles({
  root: {
    position: 'relative',
    ':hover > button': { opacity: 1 },
  },
  track: {
    display: 'flex',
    gap: tokens.spacingHorizontalL,
    overflowX: 'auto',
    scrollSnapType: 'x proximity',
    padding: tokens.spacingVerticalXS,
    scrollbarWidth: 'thin',
  },
  button: {
    position: 'absolute',
    top: '50%',
    transform: 'translateY(-50%)',
    zIndex: 2,
    opacity: 0,
    boxShadow: tokens.shadow8,
    ':focus-visible': { opacity: 1 },
    // Touch devices swipe; an invisible button would only swallow taps.
    '@media (hover: none)': { display: 'none' },
  },
  prev: { left: '-12px' },
  next: { right: '-12px' },
});

export default function HorizontalScroller({ children }: { children: React.ReactNode }) {
  const styles = useStyles();
  const ref = useRef<HTMLDivElement>(null);

  const scroll = (dir: number) => {
    if (!ref.current) return;
    ref.current.scrollBy({ left: dir * ref.current.clientWidth * 0.85, behavior: 'smooth' });
  };

  return (
    <div className={styles.root}>
      <Button
        className={mergeClasses(styles.button, styles.prev)}
        shape="circular"
        icon={<ChevronLeftRegular />}
        onClick={() => scroll(-1)}
        aria-label="Scroll left"
      />
      <div className={styles.track} ref={ref}>
        {children}
      </div>
      <Button
        className={mergeClasses(styles.button, styles.next)}
        shape="circular"
        icon={<ChevronRightRegular />}
        onClick={() => scroll(1)}
        aria-label="Scroll right"
      />
    </div>
  );
}
