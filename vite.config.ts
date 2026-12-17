import path from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import { inspectAttr } from 'kimi-plugin-inspect-react';

import { cloudflare } from "@cloudflare/vite-plugin";

function productionMetadata(configuredUrl?: string): Plugin {
  const siteUrl = configuredUrl ? new URL(configuredUrl) : undefined;
  if (siteUrl && (
    !['http:', 'https:'].includes(siteUrl.protocol) ||
    siteUrl.search || siteUrl.hash || siteUrl.username || siteUrl.password
  )) {
    throw new Error('VITE_SITE_URL must be the public HTTP(S) homepage URL without credentials, query parameters, or a fragment.');
  }
  if (siteUrl && !siteUrl.pathname.endsWith('/')) siteUrl.pathname += '/';

  return {
    name: 'riverside-production-metadata',
    apply: 'build',
    transformIndexHtml() {
      if (!siteUrl) return [];
      return [
        { tag: 'link', attrs: { rel: 'canonical', href: siteUrl.href }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:url', content: siteUrl.href }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:image', content: new URL('riverside-worship-hero.jpg', siteUrl).href }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:image:alt', content: 'Riverside Chapel worship service' }, injectTo: 'head' },
      ];
    },
    generateBundle() {
      const robots = ['User-agent: *', 'Allow: /'];
      if (siteUrl) {
        const location = siteUrl.href.replaceAll('&', '&amp;');
        const partyLocation = new URL('christmas-party-location', siteUrl).href.replaceAll('&', '&amp;');
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${location}</loc></url>\n  <url><loc>${partyLocation}</loc></url>\n</urlset>\n`,
        });
        robots.push(`Sitemap: ${new URL('sitemap.xml', siteUrl).href}`);
      }
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots.join('\n') + '\n' });
    },
  };
}

export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [
    inspectAttr(),
    react(),
    productionMetadata(loadEnv(mode, process.cwd(), 'VITE_').VITE_SITE_URL),
    cloudflare()
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
}));
