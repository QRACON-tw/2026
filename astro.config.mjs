// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import { env } from 'node:process';

export default defineConfig({
  site: 'https://qracon.entangletech.tw',
  // The default is also the canonical path (canonicalBasePath in src/utils/paths.ts).
  base: env.ASTRO_BASE_PATH ?? '/2026',
  // 舊的贊助頁網址轉到合作夥伴（目的地要自己帶 base）
  redirects: { '/sponsors': `${env.ASTRO_BASE_PATH ?? '/2026'}/partners/` },
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Noto Sans TC',
      cssVariable: '--font-noto-sans-tc',
      weights: ['400 900'],
      styles: ['normal'],
      fallbacks: ['PingFang TC', 'Microsoft JhengHei', 'sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'Barlow Condensed',
      cssVariable: '--font-barlow-condensed',
      weights: [600, 800],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['Arial Narrow', 'sans-serif'],
    },
  ],
});
