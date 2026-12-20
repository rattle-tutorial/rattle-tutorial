// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	site: 'https://rattletutorial.org',
	redirects: {
		'/sitemap.xml': '/sitemap-index.xml',
	},
	integrations: [
		starlight({
			title: 'Rattle Tutorial',
			logo: { src: './src/assets/logo.svg', alt: 'Rattle Tutorial logo' },
			customCss: ['./src/styles/custom.css'],
			// Collapsible category sections (each has an expand/collapse caret).
			// Add lessons here as new pages appear in src/content/docs/.
			sidebar: [
				{
					label: 'Getting Started',
					items: [{ label: 'Rattle HOME', slug: 'index' }],
				},
			],
		}),
	],
});
