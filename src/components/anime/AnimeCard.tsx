'use client';

import Link from 'next/link';
import {
  Badge,
  Body1Strong,
  Button,
  Caption1,
  Card,
  makeStyles,
  mergeClasses,
  ProgressBar,
  shorthands,
  Subtitle2,
  tokens,
} from '@fluentui/react-components';
import { MoreHorizontalRegular, StarFilled } from '@fluentui/react-icons';
import type { Anime } from '@/lib/types';
import { ListMenu } from './ListMenu';
import { ListBadge } from './ListStatus';

const PHONE = '@media (max-width: 600px)';

const useStyles = makeStyles({
  root: {
    position: 'relative',
    display: 'grid',
    gridTemplateColumns: '130px minmax(0, 1fr)',
    gap: tokens.spacingHorizontalL,
    height: '100%',
    boxSizing: 'border-box',
    transitionProperty: 'box-shadow, background-color',
    transitionDuration: tokens.durationNormal,
    transitionTimingFunction: tokens.curveEasyEase,
    '@media (hover: hover)': {
      ':hover': {
        backgroundColor: tokens.colorNeutralBackground1Hover,
        boxShadow: tokens.shadow8,
      },
    },
    // Only a press on the card's link, not on its menu button.
    ':has(h3 a:active)': { backgroundColor: tokens.colorNeutralBackground1Pressed },
    '@media (prefers-reduced-motion: reduce)': {
      transitionDuration: '0.01ms',
    },
  },
  // Phones, in grids and carousels: poster on top, a few lines of text below.
  stacked: {
    [PHONE]: {
      '--fui-Card--size': tokens.spacingHorizontalS,
      gridTemplateColumns: 'minmax(0, 1fr)',
      gridTemplateRows: 'auto 1fr',
      gap: tokens.spacingVerticalS,
    },
  },
  // Phones, in ranked lists: the same short text beside a small poster.
  row: {
    [PHONE]: { gridTemplateColumns: '88px minmax(0, 1fr)' },
  },
  // Moves the menu onto the poster, where it does not take width from the text.
  menuOnPoster: {
    [PHONE]: {
      position: 'absolute',
      top: tokens.spacingVerticalM,
      right: tokens.spacingHorizontalM,
      backgroundColor: tokens.colorBackgroundOverlay,
      borderRadius: tokens.borderRadiusCircular,
      // Transparent border: a 32px circle to look at, still 44px to tap.
      ...shorthands.border('6px', 'solid', 'transparent'),
      backgroundClip: 'padding-box',
    },
  },
  titleFirst: {
    [PHONE]: { order: -1, fontSize: tokens.fontSizeBase300, lineHeight: tokens.lineHeightBase300 },
  },
  statusLast: {
    [PHONE]: { order: 1, marginTop: 'auto', paddingTop: tokens.spacingVerticalXS },
  },
  // Detail the phone card leaves to the detail page.
  extra: {
    [PHONE]: { display: 'none' },
  },
  poster: {
    position: 'relative',
    alignSelf: 'start',
    aspectRatio: '5 / 7',
    overflow: 'hidden',
    borderRadius: tokens.borderRadiusMedium,
    backgroundColor: tokens.colorNeutralBackground3,
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  position: {
    position: 'absolute',
    left: tokens.spacingHorizontalXS,
    top: tokens.spacingVerticalXS,
    fontVariantNumeric: 'tabular-nums',
  },
  rating: {
    position: 'absolute',
    left: tokens.spacingHorizontalXS,
    bottom: tokens.spacingVerticalS,
  },
  progress: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
  },
  body: {
    display: 'flex',
    flexDirection: 'column',
    gap: tokens.spacingVerticalXS,
    minWidth: 0,
  },
  top: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: tokens.spacingHorizontalS,
  },
  badges: {
    display: 'flex',
    whiteSpace: 'nowrap',
    flexWrap: 'wrap',
    gap: tokens.spacingHorizontalXS,
  },
  // Sits above the stretched title link so it stays clickable.
  menuButton: {
    position: 'relative',
    zIndex: 1,
  },
  title: {
    margin: 0,
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
  },
  // The ::after overlay makes the whole card open the detail page.
  link: {
    color: 'inherit',
    textDecorationLine: 'none',
    '::after': {
      content: '""',
      position: 'absolute',
      inset: 0,
      borderRadius: tokens.borderRadiusMedium,
    },
    ':focus-visible': {
      outlineStyle: 'none',
    },
    ':focus-visible::after': {
      outline: `${tokens.strokeWidthThick} solid ${tokens.colorStrokeFocus2}`,
    },
  },
  muted: {
    color: tokens.colorNeutralForeground3,
  },
  stats: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: tokens.spacingHorizontalM,
  },
  stat: {
    display: 'flex',
    alignItems: 'center',
    gap: tokens.spacingHorizontalXS,
  },
  star: {
    color: tokens.colorPaletteMarigoldForeground2,
  },
  genres: {
    marginTop: 'auto',
    paddingTop: tokens.spacingVerticalS,
  },
});

const STATUS_COLORS = {
  'Currently Airing': 'success',
  Upcoming: 'brand',
  Finished: 'informative',
} as const;

interface AnimeCardProps {
  anime: Anime;
  currentList: string | null;
  watchedEps: number;
  onSetList: (key: string) => void;
  onRemove: () => void;
  showListStatus?: boolean;
  className?: string;
  /** Place in a ranked list, shown on the poster. */
  position?: number;
  /** How the card is arranged on phones. */
  phoneLayout?: 'stacked' | 'row';
}

export default function AnimeCard({
  anime,
  currentList,
  watchedEps,
  onSetList,
  onRemove,
  showListStatus = false,
  className,
  position,
  phoneLayout = 'stacked',
}: AnimeCardProps) {
  const styles = useStyles();
  const stacked = phoneLayout === 'stacked';

  return (
    <Card className={mergeClasses(styles.root, stacked ? styles.stacked : styles.row, className)}>
      <div className={styles.poster}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={styles.image} src={anime.poster} alt="" />
        {position !== undefined && (
          <Badge className={styles.position} appearance="filled" color="brand" size="large" shape="rounded">
            #{position}
          </Badge>
        )}
        <Badge className={styles.rating} appearance="filled" color="subtle" shape="rounded">
          {anime.ageRating}
        </Badge>
        {currentList === 'watching' && (
          <ProgressBar
            className={styles.progress}
            thickness="large"
            value={anime.episodes > 0 ? Math.min(1, watchedEps / anime.episodes) : 0}
            aria-label="Watch progress"
          />
        )}
      </div>
      <div className={styles.body}>
        <div className={mergeClasses(styles.top, stacked && styles.statusLast)}>
          <div className={styles.badges}>
            <Badge appearance="tint" color={STATUS_COLORS[anime.status]}>
              {anime.status}
            </Badge>
            {showListStatus && currentList && (
              <ListBadge list={currentList} />
            )}
          </div>
          <ListMenu
            current={currentList}
            onSetList={onSetList}
            onRemove={onRemove}
            trigger={
              <Button
                className={mergeClasses(styles.menuButton, stacked && styles.menuOnPoster)}
                appearance="subtle"
                icon={<MoreHorizontalRegular />}
                aria-label={`Manage ${anime.title}`}
              />
            }
          />
        </div>
        <Caption1 className={styles.muted} truncate wrap={false}>
          {anime.season}
        </Caption1>
        <Subtitle2 as="h3" className={mergeClasses(styles.title, stacked && styles.titleFirst)}>
          <Link className={styles.link} href={`/anime/${anime.id}`} title={anime.title}>
            {anime.title}
          </Link>
        </Subtitle2>
        <div className={styles.stats}>
          <span className={styles.stat}>
            <StarFilled className={styles.star} />
            <Body1Strong>{anime.score.toFixed(2)}</Body1Strong>
            <Caption1 className={mergeClasses(styles.muted, styles.extra)}>{anime.userCount.toLocaleString('en-US')} users</Caption1>
          </span>
          {/* Skipped when the poster badge already shows the same number. */}
          {anime.rank !== position && (
            <span className={mergeClasses(styles.stat, styles.extra)}>
              <Body1Strong>#{anime.rank.toLocaleString('en-US')}</Body1Strong>
              <Caption1 className={styles.muted}>Ranking</Caption1>
            </span>
          )}
        </div>
        {currentList === 'watching' && (
          <Caption1 className={styles.muted}>
            Ep {watchedEps} / {anime.episodes || '?'}
          </Caption1>
        )}
        <div className={mergeClasses(styles.badges, styles.genres, styles.extra)}>
          {anime.genres.filter(Boolean).map((g) => (
            <Badge key={g} appearance="outline" color="informative" shape="rounded">
              {g}
            </Badge>
          ))}
        </div>
      </div>
    </Card>
  );
}
