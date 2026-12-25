'use client';

import { useRef, useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import {
  Avatar,
  Button,
  makeStyles,
  Menu,
  MenuGroup,
  MenuGroupHeader,
  MenuItem,
  MenuList,
  MenuPopover,
  MenuTrigger,
  SearchBox,
  Subtitle2,
  Tab,
  TabList,
  tokens,
} from '@fluentui/react-components';
import { SignOutRegular } from '@fluentui/react-icons';
import type { User } from '@/lib/mal';
import { logout } from '@/app/actions';
import { useTabNavigation } from '../ui/useTabNavigation';

const useStyles = makeStyles({
  root: {
    position: 'sticky',
    top: 0,
    zIndex: 10,
    // On phones the brand and search rows scroll away and only the tabs stay pinned.
    '@media (max-width: 700px)': { top: '-112px' },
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
      gridTemplateColumns: '1fr auto',
      gridTemplateAreas: '"brand account" "search search" "nav nav"',
      gap: tokens.spacingHorizontalM,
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
  },
  nav: { gridArea: 'nav' },
  search: {
    gridArea: 'search',
    width: '260px',
    '@media (max-width: 700px)': { width: '100%', maxWidth: 'none' },
  },
  account: { gridArea: 'account' },
});

interface TopBarProps {
  userInfo?: User | null;
}

export default function TopBar({ userInfo }: TopBarProps) {
  const styles = useStyles();
  const pathname = usePathname();
  const router = useRouter();
  const navigate = useTabNavigation();
  const searchParams = useSearchParams();
  const searchInputRef = useRef<HTMLInputElement>(null);
  const q = searchParams.get('q') || '';

  // We use local state for the input but reset it when the URL changes via the key prop below
  const [searchQuery, setSearchQuery] = useState(q);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <header className={styles.root}>
      <div className={styles.inner}>
        <Link href="/" className={styles.brand}>
          <Subtitle2>JustMeGaaRa / Anime</Subtitle2>
        </Link>
        <nav className={styles.nav}>
          <TabList appearance="subtle-circular" selectedValue={pathname} onTabSelect={navigate}>
            <Tab value="/">Dashboard</Tab>
            <Tab value="/trending">Top Anime</Tab>
          </TabList>
        </nav>
        <SearchBox
          key={q}
          size="large"
          appearance="filled-darker"
          ref={searchInputRef}
          className={styles.search}
          placeholder="Search titles (Ctrl+K)"
          aria-label="Search titles"
          defaultValue={q}
          onChange={(_, data) => setSearchQuery(data.value)}
          onKeyDown={handleSearch}
        />
        <div className={styles.account}>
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
            <Button as="a" href="/auth/login" appearance="primary" shape="circular">
              Sign in with MAL
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
