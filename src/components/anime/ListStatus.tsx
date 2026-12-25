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
  badge: { gap: tokens.spacingHorizontalXS },
});

const useDotColors = makeStyles({
  watching: { backgroundColor: tokens.colorPaletteTealBorderActive },
  planned: { backgroundColor: tokens.colorPaletteBlueBorderActive },
  completed: { backgroundColor: tokens.colorPaletteGrapeBorderActive },
  'on-hold': { backgroundColor: tokens.colorPaletteMarigoldBorderActive },
  dropped: { backgroundColor: tokens.colorPaletteCranberryBorderActive },
});

const useBadgeColors = makeStyles({
  watching: {
    backgroundColor: tokens.colorPaletteTealBackground2,
    color: tokens.colorPaletteTealForeground2,
  },
  planned: {
    backgroundColor: tokens.colorPaletteBlueBackground2,
    color: tokens.colorPaletteBlueForeground2,
  },
  completed: {
    backgroundColor: tokens.colorPaletteGrapeBackground2,
    color: tokens.colorPaletteGrapeForeground2,
  },
  'on-hold': {
    backgroundColor: tokens.colorPaletteMarigoldBackground2,
    color: tokens.colorPaletteMarigoldForeground2,
  },
  dropped: {
    backgroundColor: tokens.colorPaletteCranberryBackground2,
    color: tokens.colorPaletteCranberryForeground2,
  },
});

type ColorKey = keyof ReturnType<typeof useDotColors>;

export function ListDot({ list }: { list: string }) {
  const styles = useStyles();
  const colors = useDotColors();
  return <span className={mergeClasses(styles.dot, colors[list as ColorKey])} aria-hidden="true" />;
}

export function ListBadge({ list }: { list: string }) {
  const styles = useStyles();
  const colors = useBadgeColors();
  return (
    <Badge className={mergeClasses(styles.badge, colors[list as ColorKey])} appearance="filled">
      <ListDot list={list} />
      {LIST_LABELS[list]}
    </Badge>
  );
}
