import '@/app/global.css';
import { RootProvider } from 'fumadocs-ui/provider/next';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

// Base for absolute URLs in metadata (e.g. Open Graph images).
// Includes the basePath, since Next doesn't add it to metadata URLs.
export const metadata: Metadata = {
  metadataBase: new URL('https://thenerdinme.com/surviving-the-game'),
};

const inter = Inter({
  subsets: ['latin'],
});

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={inter.className} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <RootProvider
          search={{
            options: { api: `${process.env.NEXT_PUBLIC_BASE_PATH}/api/search` },
          }}
        >
          {children}
        </RootProvider>
      </body>
    </html>
  );
}
