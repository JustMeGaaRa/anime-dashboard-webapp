'use client';

import { Body1, Card, makeStyles, Subtitle2, tokens } from '@fluentui/react-components';

const useStyles = makeStyles({
  root: {
    gridColumn: '1 / -1',
    alignItems: 'center',
    textAlign: 'center',
    padding: '48px 24px',
  },
  icon: {
    fontSize: '48px',
    color: tokens.colorNeutralForeground3,
  },
  body: {
    color: tokens.colorNeutralForeground3,
  },
});

interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  body?: string;
}

export function EmptyState({ icon, title, body }: EmptyStateProps) {
  const styles = useStyles();
  return (
    <Card className={styles.root} appearance="outline">
      <span className={styles.icon}>{icon}</span>
      <Subtitle2>{title}</Subtitle2>
      {body && <Body1 className={styles.body}>{body}</Body1>}
    </Card>
  );
}
