// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { rehypeBaseLinks } from './src/plugins/rehype-base-links.mjs';

// Where the site is served. The deploy workflow sets both from GitHub Pages, so the same code works at
// https://rattle-tutorial.github.io/rattle-tutorial/ and, once the custom domain is set, at https://rattletutorial.org/.
// A local build uses the defaults.
const site = process.env.SITE_URL || 'https://rattletutorial.org';
const base = process.env.BASE_PATH || '/';
// Absolute address of a file in public/, wherever the site is served.
const publicUrl = (file) => new URL(`${base.replace(/\/+$/, '')}/${file}`, site).href;
const publicPath = (file) => `${base.replace(/\/+$/, '')}/${file}`;

// https://astro.build/config
export default defineConfig({
	site,
	base,
	trailingSlash: 'always',
	markdown: {
		rehypePlugins: [[rehypeBaseLinks, { base }]],
	},
	integrations: [
		starlight({
			title: 'Rattle Tutorial',
			logo: { src: './src/assets/logo.svg', alt: 'Rattle Tutorial logo' },
			// New file names so browsers drop the cached old (green) icon. favicon.svg stays for anything that asks for it by name.
			favicon: '/favicon-r.svg',
			customCss: ['./src/styles/custom.css'],
			// "Star" button for our repo in the header (SocialIcons.astro), and an "Edit page" link under every page that opens its own .mdx file
			// on GitHub (readers fork the repo and send a fix as a pull request).
			social: [{ icon: 'github', label: 'Rattle Tutorial on GitHub', href: 'https://github.com/rattle-tutorial/rattle-tutorial' }],
			editLink: { baseUrl: 'https://github.com/rattle-tutorial/rattle-tutorial/edit/main/' },
			// Header: the "R in the code" mark (small version) with the wordmark "rattle" (coral) "tutorial".
			components: {
				SiteTitle: './src/components/SiteTitle.astro',
				SocialIcons: './src/components/SocialIcons.astro',
				// Light mode for first-time visitors; the theme switch still offers Dark and Auto.
				ThemeProvider: './src/components/ThemeProvider.astro',
				// Contact, Privacy Policy and the email address under every page.
				Footer: './src/components/Footer.astro',
			},
			head: [
				{ tag: 'link', attrs: { rel: 'icon', type: 'image/png', sizes: '48x48', href: publicPath('favicon-r-48.png') } },
				{ tag: 'link', attrs: { rel: 'apple-touch-icon', href: publicPath('apple-touch-icon-r.png') } },
				{ tag: 'meta', attrs: { name: 'theme-color', content: '#23262f' } },
				// The picture shown when a link to the site is shared.
				{ tag: 'meta', attrs: { property: 'og:image', content: publicUrl('og-image.png') } },
				{ tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
				{ tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
				{ tag: 'meta', attrs: { property: 'og:image:alt', content: 'Rattle Tutorial: learn Rattle step by step, with contracts, proofs and real code' } },
				{ tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
				{ tag: 'meta', attrs: { name: 'twitter:image', content: publicUrl('og-image.png') } },
				// Google Analytics (property rattletutorial.org). Only on the real domain, never on localhost or
				// a preview, and only after the page has loaded and the browser is idle, so it never slows a lesson.
				// The privacy page (/privacy-policy/) names it.
				{
					tag: 'script',
					content: `(function () {
	if (location.hostname !== 'rattletutorial.org') return;
	var id = 'G-EVN5F5X8VH';
	window.dataLayer = window.dataLayer || [];
	window.gtag = function () { window.dataLayer.push(arguments); };
	window.gtag('js', new Date());
	window.gtag('config', id);
	function load() {
		var s = document.createElement('script');
		s.async = true;
		s.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
		document.head.appendChild(s);
	}
	window.addEventListener('load', function () {
		if ('requestIdleCallback' in window) window.requestIdleCallback(load, { timeout: 4000 });
		else setTimeout(load, 1500);
	});
})();`,
				},
			],
			// Collapsible category sections (each has an expand/collapse caret).
			// Add lessons here as new pages appear in src/content/docs/.
			sidebar: [
				{
					label: 'Getting Started',
					items: [
						{ label: 'Rattle HOME', slug: 'index' },
						{ label: 'Rattle Intro', slug: 'intro' },
						{ label: 'Rattle vs Rust', slug: 'rattle-vs-rust' },
						{ label: 'Rattle for Python Developers', slug: 'rattle-for-python' },
						{ label: 'Rattle for Java Developers', slug: 'rattle-for-java' },
						{ label: 'Rattle for C# Developers', slug: 'rattle-for-csharp' },
						{ label: 'Rattle Get Started', slug: 'get-started' },
						{ label: 'Rattle Hello World', slug: 'hello-world' },
						{ label: 'Rattle Project Layout', slug: 'project-layout' },
						{ label: 'Rattle Build Commands', slug: 'building' },
					],
				},
				{
					label: 'The Rust Dialect',
					items: [
						{ label: 'Rattle Rust Dialect', slug: 'rust-dialect' },
						{ label: 'Rattle First Programs', slug: 'first-programs' },
						{ label: 'Example: Bank Account', slug: 'example-bank' },
						{ label: 'Example: Word Frequency', slug: 'example-word-frequency' },
						{ label: 'Example: Grades', slug: 'example-grades' },
						{ label: 'Rattle Testing', slug: 'testing' },
					],
				},
				{
					label: 'Contracts',
					items: [
						{ label: 'Rattle Contracts', slug: 'contracts' },
						{ label: 'Rattle Contract Notation', slug: 'contract-notation' },
						{ label: 'Rattle Total & Never Panics', slug: 'total-and-panics' },
						{ label: 'Rattle References in Contracts', slug: 'references-in-contracts' },
						{ label: 'Rattle Specs', slug: 'specs' },
						{ label: 'Rattle Invariants & Models', slug: 'invariants-and-models' },
						{ label: 'Rattle IO Contracts', slug: 'io-contracts' },
					],
				},
				{
					label: 'Proofs',
					items: [
						{ label: 'Rattle AnTT Basics', slug: 'antt-basics' },
						{ label: 'Rattle Proofs', slug: 'proofs' },
						{ label: 'Rattle Tactics & Holes', slug: 'tactics' },
						{ label: 'Rattle Loop Invariants', slug: 'loops' },
					],
				},
				{
					label: 'The Language',
					items: [
						{ label: 'Rattle Operators', slug: 'operators' },
						{ label: 'Rattle Linear Types & Drop', slug: 'linear-types' },
						{ label: 'Rattle Panics', slug: 'panics' },
						{ label: 'Rattle Generics & Sizes', slug: 'generics' },
						{ label: 'Rattle Threads & Locks', slug: 'threads' },
					],
				},
				{
					label: 'Advanced Topics',
					items: [
						{ label: 'Rattle Async & Pinning', slug: 'async-and-pinning' },
						{ label: 'Rattle SIMD', slug: 'simd' },
						{ label: 'Rattle Closure Contracts', slug: 'closure-contracts' },
						{ label: 'Rattle Trait Laws & Named Impls', slug: 'trait-laws' },
						{ label: 'Rattle Unsafe Code', slug: 'unsafe-code' },
						{ label: 'Rattle Inline Assembly', slug: 'inline-assembly' },
						{ label: 'Rattle Macros', slug: 'macros' },
						{ label: 'Rattle Standard Library', slug: 'standard-library' },
					],
				},
				{
					label: 'Building Real Programs',
					items: [{ label: 'Rattle and Databases', slug: 'databases' }],
				},
				{
					label: 'Reference',
					items: [
						{ label: 'Rattle Limitations', slug: 'limitations' },
						{ label: 'What Rattle Proves', slug: 'trust' },
						{ label: 'Rattle Cheat Sheet', slug: 'cheat-sheet' },
						{ label: 'Rattle FAQ', slug: 'faq' },
					],
				},
				{
					label: 'About',
					items: [
						{ label: 'Contact', slug: 'contact' },
						{ label: 'Privacy Policy', slug: 'privacy-policy' },
					],
				},
			],
		}),
	],
});
