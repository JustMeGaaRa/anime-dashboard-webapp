'use client';

import { Badge, makeStyles, mergeClasses, tokens } from '@fluentui/react-components';
import { LIST_LABELS } from '@/lib/data';

/** Each list keeps one color everywhere it appears. The label is always shown beside it. */
const useStyles = makeStyles({
  dot: {
    display: 'inline-block',
    flexShrink: 0,
    width: '8px',
    height: '8px',
    borderRadius: tokens.borderRadiusCircular,
  },
  // Neutral, so the dot is the only color.
  badge: {
    gap: tokens.spacingHorizontalXS,
    backgroundColor: tokens.colorNeutralBackground3,
    color: tokens.colorNeutralForeground2,
  },
});

const useDotColors = makeStyles({
  watching: { backgroundColor: tokens.colorPaletteTealBorderActive },
  planned: { backgroundColor: tokens.colorPaletteBlueBorderActive },
  completed: { backgroundColor: tokens.colorPaletteGrapeBorderActive },
  'on-hold': { backgroundColor: tokens.colorPaletteMarigoldBorderActive },
  dropped: { backgroundColor: tokens.colorPaletteCranberryBorderActive },
});

type ColorKey = keyof ReturnType<typeof useDotColors>;

export function ListDot({ list }: { list: string }) {
  const styles = useStyles();
  const colors = useDotColors();
  return <span className={mergeClasses(styles.dot, colors[list as ColorKey])} aria-hidden="true" />;
}

export function ListBadge({ list }: { list: string }) {
  const styles = useStyles();
  return (
    <Badge className={styles.badge} appearance="filled">
      <ListDot list={list} />
      {LIST_LABELS[list]}
    </Badge>
  );
}
