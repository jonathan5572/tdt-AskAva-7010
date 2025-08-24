import { defineConfig } from 'astro/config';
import netlify from '@astrojs/netlify';

export default defineConfig({
  site: 'https://your-site.netlify.app',
  integrations: [netlify()],
  output: 'static'
});
