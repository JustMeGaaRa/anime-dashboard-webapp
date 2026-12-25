'use client';

import { useEffect, useRef, useState } from 'react';
import { Body1, makeStyles, Spinner, Tab, TabList, Title2, Title3, tokens } from '@fluentui/react-components';
import { useStore } from '@/lib/store';
import AnimeCard from './anime/AnimeCard';
import { useLayoutStyles } from './ui/layout';
import { useTabNavigation } from './ui/useTabNavigation';
import type { Anime, ListKey } from '@/lib/types';
import { updateAnimeStatus, deleteAnimeFromList } from '@/app/actions';
import { unmapListStatus } from '@/lib/mapper';

const useStyles = makeStyles({
  tabs: {
    overflowX: 'auto',
    scrollbarWidth: 'none',
    padding: tokens.spacingVerticalXXS,
    marginBottom: tokens.spacingVerticalXXL,
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: tokens.spacingVerticalM,
  },
  row: {
    display: 'grid',
    gridTemplateColumns: '56px minmax(0, 1fr)',
    alignItems: 'center',
    '@media (max-width: 600px)': { gridTemplateColumns: '36px minmax(0, 1fr)' },
  },
  rank: {
    color: tokens.colorNeutralForeground3,
    fontVariantNumeric: 'tabular-nums',
  },
  end: {
    display: 'flex',
    justifyContent: 'center',
    padding: `${tokens.spacingVerticalXXL} 0`,
    color: tokens.colorNeutralForeground3,
  },
});

interface TrendingItem {
  anime: Anime;
  listKey: ListKey | null;
  watchedEps: number;
}

interface TrendingAllProps {
  initialData: TrendingItem[];
  currentType: string;
}

const TRENDING_TYPES = [
  { id: 'all', label: 'Top Anime', sub: 'Highest rated anime series of all time' },
  { id: 'bypopularity', label: 'Most Popular', sub: 'Most added to users lists' },
  { id: 'favorite', label: 'Most Favorited', sub: 'Anime with the most user favorites' },
  { id: 'airing', label: 'Top Airing', sub: 'Highest rated currently airing shows' },
  { id: 'upcoming', label: 'Top Upcoming', sub: 'Most anticipated future releases' },
];

export default function TrendingAll({ initialData, currentType }: TrendingAllProps) {
  const styles = useStyles();
  const layout = useLayoutStyles();
  const navigate = useTabNavigation({ scroll: false });
  const { lists, watchedEps, setListFor, removeFrom } = useStore();
  const [localData, setLocalData] = useState<TrendingItem[]>(initialData);
  const [count, setCount] = useState(12);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const total = localData.length;

  const currentInfo = TRENDING_TYPES.find((t) => t.id === currentType) || TRENDING_TYPES[0];


  const handleSetList = async (id: string, key: string) => {
    setLocalData((prev) =>
      prev.map((item) =>
        item.anime.id === id ? { ...item, listKey: key as ListKey } : item,
      ),
    );
    const item = localData.find((it) => it.anime.id === id);
    setListFor(id, key, item?.anime.title);

    try {
      await updateAnimeStatus(Number(id), unmapListStatus(key as ListKey));
    } catch (err) {
      console.error('[TrendingAll] Failed to update MAL status:', err);
    }
  };

  const handleRemove = async (id: string) => {
    setLocalData((prev) =>
      prev.map((item) =>
        item.anime.id === id ? { ...item, listKey: null, watchedEps: 0 } : item,
      ),
    );
    const item = localData.find((it) => it.anime.id === id);
    removeFrom(id, item?.anime.title);

    try {
      await deleteAnimeFromList(Number(id));
    } catch (err) {
      console.error('[TrendingAll] Failed to remove from MAL:', err);
    }
  };

  useEffect(() => {
    if (!sentinelRef.current) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setCount((c) => Math.min(total, c + 8));
        }
      },
      { rootMargin: '400px' },
    );
    obs.observe(sentinelRef.current);
    return () => obs.disconnect();
  }, [total]);

  const items = localData.slice(0, count);

  return (
    <main className={layout.page}>
      <div className={layout.pageHead}>
        <Title2 as="h1">{currentInfo.label}</Title2>
        <Body1 className={layout.muted}>
          {currentInfo.sub} · Showing {items.length} of {total}
        </Body1>
      </div>

      <TabList
        className={styles.tabs}
        appearance="filled-circular"
        selectedValue={`/trending?type=${currentType}`}
        onTabSelect={navigate}
      >
        {TRENDING_TYPES.map((type) => (
          <Tab key={type.id} value={`/trending?type=${type.id}`}>
            {type.label}
          </Tab>
        ))}
      </TabList>

      <div className={styles.list}>
        {items.map((item, i) => (
          <div className={styles.row} key={item.anime.id}>
            <Title3 className={styles.rank}>{String(i + 1).padStart(2, '0')}</Title3>
            <AnimeCard
              anime={item.anime}
              currentList={item.listKey ?? lists[item.anime.id] ?? null}
              watchedEps={item.watchedEps || (watchedEps[item.anime.id] ?? 0)}
              onSetList={(k) => handleSetList(item.anime.id, k)}
              onRemove={() => handleRemove(item.anime.id)}
              showListStatus={true}
            />
          </div>
        ))}
        {count < total && (
          <div className={styles.end} ref={sentinelRef}>
            <Spinner size="tiny" label="Loading more…" />
          </div>
        )}
        {count >= total && total > 0 && <Body1 className={styles.end}>You&apos;ve reached the end.</Body1>}
        {total === 0 && <Body1 className={styles.end}>No data available at the moment.</Body1>}
      </div>
    </main>
  );
}
