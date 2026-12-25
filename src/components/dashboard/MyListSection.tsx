'use client';

import {
  Button,
  CounterBadge,
  Dropdown,
  makeStyles,
  mergeClasses,
  Option,
  shorthands,
  Tab,
  TabList,
  tokens,
  Tooltip,
} from '@fluentui/react-components';
import {
  ArrowSortDownLinesRegular,
  ArrowSortUpLinesRegular,
  TextBulletListRegular,
} from '@fluentui/react-icons';
import type { Anime } from '@/lib/types';
import AnimeCard from '../anime/AnimeCard';
import { FILTERS } from '@/lib/data';
import type { MALListItem } from '@/app/page';
import { ListDot } from '../anime/ListStatus';
import { EmptyState } from '../ui/EmptyState';
import { useLayoutStyles } from '../ui/layout';
import { SectionHeader } from '../ui/SectionHeader';

const useStyles = makeStyles({
  sort: {
    display: 'flex',
    alignItems: 'center',
    gap: tokens.spacingHorizontalS,
  },
  dropdown: { minWidth: '160px' },
  // Matches the borderless dropdown beside it.
  sortButton: {
    backgroundColor: tokens.colorNeutralBackground1,
    ...shorthands.borderColor('transparent'),
  },
  tabs: {
    overflowX: 'auto',
    scrollbarWidth: 'none',
    padding: tokens.spacingVerticalXXS,
    marginBottom: tokens.spacingVerticalL,
  },
  count: { marginLeft: tokens.spacingHorizontalS },
});

const SORT_LABELS = {
  date_added: 'Date Added',
  name: 'Name',
  release_date: 'Release Date',
} as const;

interface MyListSectionProps {
  filteredMyList: Anime[];
  malList: MALListItem[] | null;
  lists: Record<string, string>;
  listsMap: Record<string, string>;
  watchedEpsMap: Record<string, number>;
  activeFilter: string;
  setActiveFilter: (f: string) => void;
  sortBy: keyof typeof SORT_LABELS;
  setSortBy: (s: 'name' | 'release_date' | 'date_added') => void;
  sortOrder: 'asc' | 'desc';
  setSortOrder: (o: 'asc' | 'desc') => void;
  handleSetList: (id: string, k: string) => void;
  handleRemove: (id: string) => void;
}

export function MyListSection({
  filteredMyList,
  malList,
  lists,
  listsMap,
  watchedEpsMap,
  activeFilter,
  setActiveFilter,
  sortBy,
  setSortBy,
  sortOrder,
  setSortOrder,
  handleSetList,
  handleRemove,
}: MyListSectionProps) {
  const styles = useStyles();
  const layout = useLayoutStyles();
  const sortLabel = sortOrder === 'asc' ? 'Sort ascending' : 'Sort descending';

  return (
    <section className={layout.section}>
      <SectionHeader title="My list" subtitle="Everything you're tracking">
        <div className={styles.sort}>
          <Dropdown
            size="large"
            appearance="filled-lighter"
            className={styles.dropdown}
            aria-label="Sort by"
            value={SORT_LABELS[sortBy]}
            selectedOptions={[sortBy]}
            onOptionSelect={(_, data) => setSortBy(data.optionValue as keyof typeof SORT_LABELS)}
          >
            {Object.entries(SORT_LABELS).map(([value, label]) => (
              <Option key={value} value={value}>
                {label}
              </Option>
            ))}
          </Dropdown>
          <Tooltip content={sortLabel} relationship="label">
            <Button
              className={styles.sortButton}
              icon={sortOrder === 'asc' ? <ArrowSortUpLinesRegular /> : <ArrowSortDownLinesRegular />}
              onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
            />
          </Tooltip>
        </div>
      </SectionHeader>
      <TabList
        className={mergeClasses('list-filters', styles.tabs)}
        appearance="filled-circular"
        aria-label="Filter my list"
        selectedValue={activeFilter}
        onTabSelect={(_, data) => setActiveFilter(data.value as string)}
      >
        {FILTERS.map((f) => {
          const count = malList
            ? malList.filter((item) => item.listKey === f.key).length
            : Object.values(lists).filter((v) => v === f.key).length;
          return (
            <Tab key={f.key} id={`list-tab-${f.key}`} value={f.key} aria-controls="list-panel" icon={<ListDot list={f.key} />}>
              {f.label}
              <CounterBadge
                className={styles.count}
                count={count}
                showZero
                overflowCount={9999}
                appearance="filled"
                color="informative"
              />
            </Tab>
          );
        })}
      </TabList>
      <div
        className={layout.grid}
        id="list-panel"
        role="tabpanel"
        aria-labelledby={`list-tab-${activeFilter}`}
      >
        {filteredMyList.length === 0 ? (
          <EmptyState
            icon={<TextBulletListRegular />}
            title={`Nothing in ${FILTERS.find((f) => f.key === activeFilter)?.label.toLowerCase()}`}
            body="Use the menu on any card to move it here."
          />
        ) : (
          filteredMyList.map((a) => (
            <AnimeCard
              key={a.id}
              anime={a}
              currentList={listsMap[a.id] ?? null}
              watchedEps={watchedEpsMap[a.id] ?? 0}
              onSetList={(k) => handleSetList(a.id, k)}
              onRemove={() => handleRemove(a.id)}
            />
          ))
        )}
      </div>
    </section>
  );
}
