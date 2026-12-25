'use client';

import {
  Badge,
  Body1,
  Body1Strong,
  Button,
  Caption1,
  Card,
  makeStyles,
  MenuButton,
  Title1,
  tokens,
} from '@fluentui/react-components';
import { CalendarRegular, ClockRegular, MicRegular, PlayFilled, TvRegular } from '@fluentui/react-icons';
import { LIST_LABELS } from '@/lib/data';
import type { Anime } from '@/lib/types';
import { ListMenu } from './ListMenu';
import { ListDot } from './ListStatus';

const useStyles = makeStyles({
  root: {
    display: 'grid',
    gridTemplateColumns: '220px minmax(0, 1fr)',
    gap: tokens.spacingHorizontalXXXL,
    padding: tokens.spacingHorizontalXXXL,
    marginBottom: '56px',
    '@media (max-width: 800px)': {
      gridTemplateColumns: 'minmax(0, 1fr)',
      padding: tokens.spacingHorizontalXL,
    },
  },
  poster: {
    position: 'relative',
    alignSelf: 'start',
    aspectRatio: '5 / 7',
    overflow: 'hidden',
    borderRadius: tokens.borderRadiusXLarge,
    boxShadow: tokens.shadow16,
    '@media (max-width: 800px)': { width: '160px' },
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  rating: {
    position: 'absolute',
    left: tokens.spacingHorizontalS,
    bottom: tokens.spacingVerticalS,
  },
  main: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: tokens.spacingVerticalL,
    minWidth: 0,
  },
  title: { margin: 0 },
  row: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: tokens.spacingHorizontalS,
  },
  synopsis: {
    maxWidth: '70ch',
    margin: 0,
    color: tokens.colorNeutralForeground2,
  },
  attrs: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
    gap: tokens.spacingHorizontalXL,
    alignSelf: 'stretch',
    margin: 0,
    paddingTop: tokens.spacingVerticalL,
    borderTop: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
  },
  term: { color: tokens.colorNeutralForeground3 },
  details: { margin: 0 },
});

interface DetailHeroProps {
  anime: Anime;
  currentList: string | null;
  watchedEps: number;
  onSetList: (k: string) => void;
  onRemove: () => void;
}

export function DetailHero({
  anime,
  currentList,
  watchedEps,
  onSetList,
  onRemove,
}: DetailHeroProps) {
  const styles = useStyles();
  const attributes = [
    ['Studio', anime.studio],
    ['Source', anime.source],
    ['Genres', anime.genres.filter(Boolean).join(', ')],
    ['Status', anime.status],
    ['Score', `★ ${anime.score.toFixed(2)}`],
    ['Ranked', `#${anime.rank}`],
  ];

  return (
    <Card className={styles.root}>
      <div className={styles.poster}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={styles.image} src={anime.poster} alt="" />
        <Badge className={styles.rating} appearance="filled" color="subtle" shape="rounded">
          {anime.ageRating}
        </Badge>
      </div>

      <div className={styles.main}>
        <Badge appearance="tint" color="brand" size="large">#{anime.rank} Spotlight</Badge>
        <Title1 as="h1" className={styles.title}>{anime.title}</Title1>
        <div className={styles.row}>
          <Badge appearance="outline" color="informative" size="large" icon={<TvRegular />}>TV</Badge>
          <Badge appearance="outline" color="informative" size="large" icon={<ClockRegular />}>{anime.duration}m</Badge>
          <Badge appearance="outline" color="informative" size="large" icon={<CalendarRegular />}>{anime.season}</Badge>
          <Badge appearance="tint" color="brand" size="large">HD</Badge>
          <Badge appearance="tint" color="success" size="large">CC {anime.episodes || '?'}</Badge>
          <Badge appearance="tint" color="important" size="large" icon={<MicRegular />}>
            {anime.episodes > 0 ? Math.max(2, anime.episodes - 4) : '?'}
          </Badge>
        </div>
        <Body1 as="p" className={styles.synopsis}>{anime.synopsis}</Body1>
        <div className={styles.row}>
          <Button appearance="primary" shape="circular" size="large" icon={<PlayFilled />}>
            {currentList === 'watching' ? `Continue Ep ${watchedEps + 1}` : 'Watch Now'}
          </Button>
          <ListMenu
            current={currentList}
            onSetList={onSetList}
            onRemove={onRemove}
            trigger={
              <MenuButton size="large" shape="circular" icon={currentList ? <ListDot list={currentList} /> : undefined}>{currentList ? LIST_LABELS[currentList] : 'Add to list'}</MenuButton>
            }
          />
        </div>
        <dl className={styles.attrs}>
          {attributes.map(([term, details]) => (
            <div key={term}>
              <dt><Caption1 className={styles.term}>{term}</Caption1></dt>
              <dd className={styles.details}><Body1Strong>{details}</Body1Strong></dd>
            </div>
          ))}
        </dl>
      </div>
    </Card>
  );
}
