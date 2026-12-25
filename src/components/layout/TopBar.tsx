'use client';

import { useRef, useCallback, useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import {
  Avatar,
  Button,
  makeStyles,
  mergeClasses,
  Menu,
  MenuGroup,
  MenuGroupHeader,
  MenuItem,
  MenuList,
  MenuPopover,
  MenuTrigger,
  SearchBox,
  Subtitle2,
  tokens,
} from '@fluentui/react-components';
import { ArrowLeftRegular, SearchRegular, SignOutRegular } from '@fluentui/react-icons';
import type { User } from '@/lib/mal';
import { logout } from '@/app/actions';
import { NavLinks } from '../ui/NavLinks';

const NAV_ITEMS = [
  { href: '/', label: 'Dashboard' },
  { href: '/trending', label: 'Top Anime' },
];

const useStyles = makeStyles({
  root: {
    position: 'sticky',
    top: 0,
    zIndex: 10,
    // On phones the brand row scrolls away and only the navigation stays pinned.
    '@media (max-width: 700px)': { top: '-56px' },
    backgroundColor: tokens.colorNeutralBackground1,
    boxShadow: tokens.shadow8,
  },
  inner: {
    display: 'grid',
    gridTemplateColumns: 'auto 1fr auto auto',
    gridTemplateAreas: '"brand nav search account"',
    alignItems: 'center',
    gap: tokens.spacingHorizontalXXL,
    maxWidth: '1320px',
    margin: '0 auto',
    padding: `${tokens.spacingVerticalS} ${tokens.spacingHorizontalXXL}`,
    '@media (max-width: 700px)': {
      gridTemplateColumns: 'minmax(0, 1fr) auto auto',
      gridTemplateAreas: '"brand toggle account" "nav nav nav"',
      columnGap: tokens.spacingHorizontalS,
      rowGap: tokens.spacingVerticalXS,
      padding: `${tokens.spacingVerticalS} ${tokens.spacingHorizontalL}`,
    },
  },
  brand: {
    gridArea: 'brand',
    display: 'flex',
    alignItems: 'center',
    minHeight: '44px',
    color: 'inherit',
    textDecorationLine: 'none',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
  },
  brandText: {
    '@media (max-width: 359px)': { fontSize: tokens.fontSizeBase300 },
  },
  nav: { gridArea: 'nav' },
  search: {
    gridArea: 'search',
    width: '260px',
    '@media (max-width: 700px)': { display: 'none' },
  },
  searchBox: { flexGrow: 1, width: '100%', minWidth: 0, maxWidth: 'none' },
  searchInput: { minWidth: 0, width: '100%' },
  // The open search field takes over the brand row on phones.
  searchOpen: {
    '@media (max-width: 700px)': {
      display: 'flex',
      alignItems: 'center',
      gap: tokens.spacingHorizontalS,
      width: 'auto',
      gridArea: '1 / 1 / 2 / -1',
    },
  },
  hiddenOnPhone: {
    '@media (max-width: 700px)': { display: 'none' },
  },
  phoneOnly: {
    display: 'none',
    '@media (max-width: 700px)': { display: 'inline-flex' },
  },
  searchToggle: { gridArea: 'toggle' },
  account: { gridArea: 'account' },
});

interface TopBarProps {
  userInfo?: User | null;
}

export default function TopBar({ userInfo }: TopBarProps) {
  const styles = useStyles();
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const searchInputRef = useRef<HTMLInputElement>(null);
  const q = searchParams.get('q') || '';

  // We use local state for the input but reset it when the URL changes via the key prop below
  const [searchQuery, setSearchQuery] = useState(q);

  const [searchOpen, setSearchOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // flushSync so the field is visible when focused; phones only raise the keyboard from a tap.
  const openSearch = useCallback(() => {
    flushSync(() => setSearchOpen(true));
    searchInputRef.current?.focus();
  }, []);

  const closeSearch = () => {
    flushSync(() => setSearchOpen(false));
    toggleRef.current?.focus();
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        openSearch();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [openSearch]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setSearchOpen(false);
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <header className={styles.root}>
      <div className={styles.inner}>
        <Link href="/" className={mergeClasses(styles.brand, searchOpen && styles.hiddenOnPhone)}>
          <Subtitle2 wrap={false} truncate block className={styles.brandText}>
            JustMeGaaRa / Anime
          </Subtitle2>
        </Link>
        <NavLinks label="Main" className={styles.nav} items={NAV_ITEMS} current={pathname} />
        <form
          role="search"
          className={mergeClasses(styles.search, searchOpen && styles.searchOpen)}
          onSubmit={handleSearch}
          onKeyDown={(e) => {
            if (searchOpen && e.key === 'Escape') closeSearch();
          }}
        >
          {searchOpen && (
            <Button
              className={styles.phoneOnly}
              appearance="subtle"
              icon={<ArrowLeftRegular />}
              aria-label="Close search"
              onClick={closeSearch}
            />
          )}
          <SearchBox
            key={q}
            size="large"
            appearance="filled-darker"
            ref={searchInputRef}
            className={styles.searchBox}
            input={{ className: styles.searchInput }}
            placeholder="Search titles"
            aria-label="Search titles"
            aria-keyshortcuts="Control+K Meta+K"
            enterKeyHint="search"
            defaultValue={q}
            onChange={(_, data) => setSearchQuery(data.value)}
          />
        </form>
        <Button
          ref={toggleRef}
          className={mergeClasses(styles.phoneOnly, styles.searchToggle, searchOpen && styles.hiddenOnPhone)}
          appearance="subtle"
          icon={<SearchRegular />}
          aria-label="Open search"
          onClick={openSearch}
        />
        <div className={mergeClasses(styles.account, searchOpen && styles.hiddenOnPhone)}>
          {userInfo ? (
            <Menu>
              <MenuTrigger disableButtonEnhancement>
                <Button
                  appearance="transparent"
                  aria-label="Account"
                  icon={
                    <Avatar
                      name={userInfo.name}
                      image={userInfo.picture ? { src: userInfo.picture } : undefined}
                      size={32}
                      color="brand"
                    />
                  }
                />
              </MenuTrigger>
              <MenuPopover>
                <MenuList>
                  <MenuGroup>
                    <MenuGroupHeader>{userInfo.name} · MyAnimeList</MenuGroupHeader>
                    <MenuItem icon={<SignOutRegular />} onClick={() => logout()}>
                      Logout
                    </MenuItem>
                  </MenuGroup>
                </MenuList>
              </MenuPopover>
            </Menu>
          ) : (
            <Button as="a" href="/auth/login" appearance="primary" shape="circular" aria-label="Sign in with MAL">
              Sign in<span className={styles.hiddenOnPhone}>&nbsp;with MAL</span>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
