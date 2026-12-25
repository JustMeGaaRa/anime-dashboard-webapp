'use client';

import { useEffect, useRef, useState } from 'react';
import { Button, makeStyles, mergeClasses, tokens } from '@fluentui/react-components';
import { ChevronLeftRegular, ChevronRightRegular } from '@fluentui/react-icons';

const FADE = '32px';

const useStyles = makeStyles({
  root: {
    position: 'relative',
  },
  track: {
    display: 'flex',
    gap: tokens.spacingHorizontalL,
    overflowX: 'auto',
    scrollSnapType: 'x proximity',
    padding: tokens.spacingVerticalXS,
    scrollbarWidth: 'thin',
  },
  // An edge fades only while there is more to see on that side.
  fadeStart: { maskImage: `linear-gradient(to right, transparent, black ${FADE})` },
  fadeEnd: { maskImage: `linear-gradient(to left, transparent, black ${FADE})` },
  fadeBoth: {
    maskImage: `linear-gradient(to right, transparent, black ${FADE}, black calc(100% - ${FADE}), transparent)`,
  },
  button: {
    position: 'absolute',
    top: '50%',
    transform: 'translateY(-50%)',
    zIndex: 2,
    boxShadow: tokens.shadow8,
    // Touch devices swipe; the peeking card and fade are their cue.
    '@media (hover: none)': { display: 'none' },
  },
  prev: { left: '-12px' },
  next: { right: '-12px' },
});

export default function HorizontalScroller({ children }: { children: React.ReactNode }) {
  const styles = useStyles();
  const ref = useRef<HTMLDivElement>(null);
  const [more, setMore] = useState({ before: false, after: false });

  useEffect(() => {
    const track = ref.current;
    if (!track) return;
    const update = () => {
      const before = track.scrollLeft > 8;
      const after = track.scrollLeft + track.clientWidth < track.scrollWidth - 8;
      setMore((prev) => (prev.before === before && prev.after === after ? prev : { before, after }));
    };
    update();
    track.addEventListener('scroll', update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(track);
    return () => {
      track.removeEventListener('scroll', update);
      observer.disconnect();
    };
  }, [children]);

  const scroll = (dir: number) => {
    if (!ref.current) return;
    ref.current.scrollBy({ left: dir * ref.current.clientWidth * 0.85, behavior: 'smooth' });
  };

  return (
    <div className={styles.root}>
      {more.before && (
        <Button
          className={mergeClasses(styles.button, styles.prev)}
          shape="circular"
          icon={<ChevronLeftRegular />}
          onClick={() => scroll(-1)}
          aria-label="Scroll left"
        />
      )}
      <div
        className={mergeClasses(
          styles.track,
          more.before && styles.fadeStart,
          more.after && styles.fadeEnd,
          more.before && more.after && styles.fadeBoth,
        )}
        ref={ref}
      >
        {children}
      </div>
      {more.after && (
        <Button
          className={mergeClasses(styles.button, styles.next)}
          shape="circular"
          icon={<ChevronRightRegular />}
          onClick={() => scroll(1)}
          aria-label="Scroll right"
        />
      )}
    </div>
  );
}
