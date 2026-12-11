import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

// Shared hosts (e.g. CloudLinux) cap processes per account; Next's default
// one-worker-per-CPU build then fails with `spawn ... EAGAIN`.
// Build there with LOW_RESOURCE_BUILD=1 to use a single worker.
const lowResource = process.env.LOW_RESOURCE_BUILD === '1';

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  basePath: '/surviving-the-game',
  metadataBaseUrl: 'https://thenerdinme.com/surviving-the-game',
  ...(lowResource && {
    experimental: {
      cpus: 1,
      webpackBuildWorker: false,
    },
  }),
};

export default withMDX(config);
