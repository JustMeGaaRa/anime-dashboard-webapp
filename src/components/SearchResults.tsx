'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Body1, Button, Title2 } from '@fluentui/react-components';
import { ArrowLeftRegular, SearchRegular } from '@fluentui/react-icons';
import { useStore } from '@/lib/store';
import AnimeCard from './anime/AnimeCard';
import { EmptyState } from './ui/EmptyState';
import { useLayoutStyles } from './ui/layout';
import type { Anime, ListKey } from '@/lib/types';
import { updateAnimeStatus, deleteAnimeFromList } from '@/app/actions';
import { unmapListStatus } from '@/lib/mapper';

interface SearchItem {
  anime: Anime;
  listKey: ListKey | null;
  watchedEps: number;
}

interface SearchResultsProps {
  query: string;
  initialData: SearchItem[];
}

export default function SearchResults({ query, initialData }: SearchResultsProps) {
  const layout = useLayoutStyles();
  const router = useRouter();
  const { lists, watchedEps, setListFor, removeFrom } = useStore();
  const [localData, setLocalData] = useState<SearchItem[]>(initialData);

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
      console.error('[SearchResults] Failed to update MAL status:', err);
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
      console.error('[SearchResults] Failed to remove from MAL:', err);
    }
  };

  return (
    <main className={layout.page}>
      <div className={layout.pageHead}>
        <Button appearance="subtle" icon={<ArrowLeftRegular />} onClick={() => router.push('/')}>
          Back to dashboard
        </Button>
        <Title2 as="h1">Search results</Title2>
        <Body1 className={layout.muted}>
          Found {localData.length} titles for &ldquo;{query}&rdquo;
        </Body1>
      </div>

      {localData.length > 0 ? (
        <div className={layout.grid}>
          {localData.map((item) => (
            <AnimeCard
              key={item.anime.id}
              anime={item.anime}
              currentList={item.listKey ?? lists[item.anime.id] ?? null}
              watchedEps={item.watchedEps || (watchedEps[item.anime.id] ?? 0)}
              onSetList={(k) => handleSetList(item.anime.id, k)}
              onRemove={() => handleRemove(item.anime.id)}
              showListStatus={true}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<SearchRegular />}
          title="No results found"
          body={'Try searching for something else, like "Cowboy Bebop" or "Frieren"'}
        />
      )}
    </main>
  );
}
