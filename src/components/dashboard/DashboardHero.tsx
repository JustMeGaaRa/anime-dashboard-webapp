'use client';

import { Body1, Caption1, Card, makeStyles, Title1, Title3, tokens } from '@fluentui/react-components';
import type { MALProfileData } from '@/app/page';

const useStyles = makeStyles({
  root: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: tokens.spacingHorizontalXXL,
    marginBottom: '56px',
    '@media (max-width: 700px)': { marginBottom: '48px' },
  },
  eyebrow: { color: tokens.colorBrandForeground1 },
  title: {
    display: 'block',
    margin: 0,
  },
  stats: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: tokens.spacingHorizontalS,
    '@media (max-width: 600px)': {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
      width: '100%',
    },
  },
  stat: {
    minWidth: '104px',
    gap: 0,
    '@media (max-width: 600px)': {
      minWidth: 0,
      alignItems: 'center',
      textAlign: 'center',
      paddingLeft: tokens.spacingHorizontalXS,
      paddingRight: tokens.spacingHorizontalXS,
    },
  },
  label: { color: tokens.colorNeutralForeground3 },
});

interface DashboardHeroProps {
  malData?: MALProfileData | null;
  stats: {
    watching: number;
    planned: number;
    completed: number;
    total: number;
  };
}

export function DashboardHero({ malData, stats }: DashboardHeroProps) {
  const styles = useStyles();
  const items = [
    { label: 'Watching', value: stats.watching },
    { label: 'Planned', value: stats.planned },
    { label: 'Completed', value: stats.completed },
    { label: 'Total', value: stats.total },
  ];

  return (
    <section className={styles.root}>
      <div>
        <Body1 className={styles.eyebrow}>Welcome back{malData?.user.name ? `, ${malData.user.name}` : ''}</Body1>
        <Title1 as="h1" className={styles.title}>What are you watching tonight?</Title1>
      </div>
      <div className={styles.stats}>
        {items.map((item) => (
          <Card key={item.label} className={styles.stat}>
            <Title3>{item.value}</Title3>
            <Caption1 className={styles.label}>{item.label}</Caption1>
          </Card>
        ))}
      </div>
    </section>
  );
}
