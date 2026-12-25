'use client';

import { Caption1, makeStyles, Subtitle1, tokens } from '@fluentui/react-components';

const useStyles = makeStyles({
  root: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: tokens.spacingHorizontalL,
    marginBottom: tokens.spacingVerticalL,
  },
  title: {
    margin: 0,
  },
  sub: {
    display: 'block',
    color: tokens.colorNeutralForeground3,
  },
});

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}

export function SectionHeader({ title, subtitle, children }: SectionHeaderProps) {
  const styles = useStyles();
  return (
    <header className={styles.root}>
      <div>
        <Subtitle1 as="h2" className={styles.title}>{title}</Subtitle1>
        {subtitle && <Caption1 className={styles.sub}>{subtitle}</Caption1>}
      </div>
      {children}
    </header>
  );
}
