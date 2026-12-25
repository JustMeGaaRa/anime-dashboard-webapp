import type { Metadata } from 'next';
import { StoreProvider } from '@/lib/store';
import { Providers } from './providers';
import './globals.css';

export const metadata: Metadata = {
  title: 'JustMeGaaRa × Anime',
  description: 'Personal anime dashboard',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <StoreProvider>{children}</StoreProvider>
        </Providers>
      </body>
    </html>
  );
}
