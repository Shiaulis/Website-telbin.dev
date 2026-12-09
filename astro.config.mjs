// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { frontMatterDay, lastCommitDay, newestDay } from './sitemap-lastmod.mjs';

// <lastmod> of a sitemap URL: the post's own date, or the last Git commit that touched the page's
// source, never the build time.
/** @param {string} pathname */
function lastModified(pathname) {
	const post = /^\/blog\/([^/]+)\/$/.exec(pathname)?.[1];
	if (post) return frontMatterDay(`src/content/blog/${post}.md`);
	if (pathname === '/') return lastCommitDay('src/pages/index.astro', 'src/components');
	if (pathname === '/about/') return lastCommitDay('src/pages/about.astro', 'src/data/experience.ts');
	if (pathname === '/blog/') return lastCommitDay('src/pages/blog/index.astro', 'src/content/blog');
	return undefined;
}

// https://astro.build/config
export default defineConfig({
	site: 'https://telbin.dev',
	// Fonts are downloaded at build time and served from telbin.dev (no requests to Google).
	fonts: [
		{
			provider: fontProviders.fontsource(),
			name: 'Plus Jakarta Sans',
			cssVariable: '--font-jakarta',
			weights: ['400 700'],
			// No italic file (~30 KB): only the short hero greeting is italic, and the browser's
			// slanted version of the upright font looks nearly the same there.
			styles: ['normal'],
			subsets: ['latin', 'latin-ext'],
			fallbacks: ['system-ui', 'sans-serif'],
		},
		{
			provider: fontProviders.fontsource(),
			name: 'Source Serif 4',
			cssVariable: '--font-source-serif',
			// Static 400/700 files instead of the variable font: blog text only uses regular and bold,
			// and the variable file was ~120 KB, most of a post page's download.
			weights: [400, 700],
			styles: ['normal', 'italic'],
			subsets: ['latin', 'latin-ext'],
			fallbacks: ['Georgia', 'serif'],
		},
		{
			provider: fontProviders.fontsource(),
			name: 'Fira Code',
			cssVariable: '--font-fira-code',
			weights: ['400 600'],
			styles: ['normal'],
			subsets: ['latin', 'latin-ext'],
			fallbacks: ['ui-monospace', 'monospace'],
		},
	],
	// Content-Security-Policy: Astro adds a <meta> CSP to every page with sha256 hashes of its own
	// inline scripts and styles (computed at build time, so they never go stale). Directives that
	// don't depend on hashes (frame-ancestors, upgrade-insecure-requests, etc.) are sent as a second
	// policy header from public/.htaccess — keeping upgrade-insecure-requests out of the <meta> tag
	// also lets Safari load `astro preview` over http://localhost without upgrading assets to https.
	security: {
		csp: {
			directives: [
				"default-src 'self'",
				"img-src 'self'",
				"font-src 'self'",
				"connect-src 'self'",
			],
		},
	},
	// Shiki colours code blocks with inline style="" attributes, which the CSP above blocks.
	// Code blocks are styled by .post-content pre in global.css instead.
	markdown: {
		syntaxHighlight: false,
	},
	integrations: [
		sitemap({
			serialize(item) {
				const lastmod = lastModified(new URL(item.url).pathname);
				return lastmod ? { ...item, lastmod } : item;
			},
			filter: (page) => !/^\/404\/?$/.test(new URL(page).pathname),
		}),
	],
});
