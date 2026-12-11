import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

// Shared hosts (e.g. CloudLinux) cap processes per account; Next's default
// one-worker-per-CPU build then fails with `spawn ... EAGAIN`.
// Build there with LOW_RESOURCE_BUILD=1 to use a single worker.
const lowResource = process.env.LOW_RESOURCE_BUILD === '1';

// In production the site is served from a sub-path; `next dev` stays at the
// root (localhost:3000). Exposed to the app as NEXT_PUBLIC_BASE_PATH for URLs
// Next doesn't prefix itself (e.g. the search API fetch).
const isDev = process.env.NODE_ENV === 'development';
const basePath = isDev ? '' : '/surviving-the-game';

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  ...(lowResource && {
    experimental: {
      cpus: 1,
      webpackBuildWorker: false,
    },
  }),
};

export default withMDX(config);
