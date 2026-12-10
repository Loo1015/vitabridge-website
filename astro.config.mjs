import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://vitabridge.org',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: url =>
        !/\/(?:download\/thanks|404)\/$/.test(new URL(url).pathname),
      i18n: { defaultLocale: 'zh-cn', locales: { 'zh-cn': 'zh-CN', en: 'en' } },
    }),
    starlight({
      title: 'VitaBridge',
      locales: {
        root: { label: '简体中文', lang: 'zh-CN' },
        en: { label: 'English', lang: 'en' },
      },
      sidebar: [
        {
          label: 'Guides',
          translations: { 'zh-CN': '使用指南' },
          items: [
            { slug: 'docs' },
            { slug: 'docs/pairing-key' },
            { slug: 'docs/compatibility' },
            { slug: 'docs/mcp-rest' },
            { slug: 'docs/background' },
          ],
        },
      ],
      components: {
        SiteTitle: './src/components/ui/starlight/SiteTitle.astro',
      },
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/Loo1015/VitaBridge',
        },
      ],
      head: [
        {
          tag: 'meta',
          attrs: {
            property: 'og:image',
            content: 'https://vitabridge.org/media/social.webp',
          },
        },
      ],
      disable404Route: true,
      favicon: '/media/app-icon.png',
      customCss: [
        './src/assets/styles/theme.css',
        './src/assets/styles/starlight.css',
        './src/assets/styles/headings.css',
      ],
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
