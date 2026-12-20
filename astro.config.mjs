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
					items: [
						{ label: 'Rattle HOME', slug: 'index' },
						{ label: 'Rattle Intro', slug: 'intro' },
						{ label: 'Rattle vs Rust', slug: 'rattle-vs-rust' },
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
					label: 'Reference',
					items: [
						{ label: 'Rattle Limitations', slug: 'limitations' },
						{ label: 'What Rattle Proves', slug: 'trust' },
						{ label: 'Rattle Cheat Sheet', slug: 'cheat-sheet' },
						{ label: 'Rattle FAQ', slug: 'faq' },
					],
				},
			],
		}),
	],
});
