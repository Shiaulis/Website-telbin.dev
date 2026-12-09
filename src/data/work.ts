// An artifact is one card under a project. With `url` the whole card links to that public page;
// without it (internal work with nothing public to point to) the card is plain text.
export interface WorkArtifact {
	kind: string;
	title: string;
	url?: string;
	urlLabel?: string;
	description: string;
	repoUrl?: string;
	repoLabel?: string;
}

export interface WorkProject {
	slug: string;
	title: string;
	tags: string;
	summary: string;
	storyUrl?: string;
	storyLabel?: string;
	// Small print under the summary, e.g. a trademark notice for an employer's product.
	note?: string;
	coverImage: {
		src: string;
		alt: string;
		width: number;
		height: number;
	};
	secondaryImage?: {
		src: string;
		alt: string;
		width: number;
		height: number;
	};
	artifacts: WorkArtifact[];
}

export const workProjects: WorkProject[] = [
	{
		slug: 'eesti-ilm',
		title: 'Eesti Ilm',
		tags: 'iOS · Web · Design System',
		summary:
			"A native iOS weather app fetching official forecasts from Estonia's Environment Agency. Originally built as a learning project, then revived in a week with AI agents—rebuilding the app, website, localization workflow, release automation, and a shared design book from scratch.",
		storyUrl: '/blog/what-ive-learned-while-shipping-my-app/',
		storyLabel: 'Read how I shipped it with AI',
		coverImage: {
			src: '/images/what-ive-learned-while-shipping-my-app/eesti-ilm-cover.jpg',
			alt: 'Eesti Ilm iOS app icon and forecast screen against a warm dusk gradient',
			width: 2400,
			height: 1350,
		},
		secondaryImage: {
			src: '/images/what-ive-learned-while-shipping-my-app/eesti-ilm-design-book.jpg',
			alt: 'Loojang design book showing Eesti Ilm positioning, icon, and evening color palette',
			width: 2400,
			height: 1800,
		},
		artifacts: [
			{
				kind: 'iOS App',
				title: 'Eesti Ilm App',
				url: 'https://apps.apple.com/app/id1534551991',
				urlLabel: 'apps.apple.com',
				description:
					'Native Swift weather companion for Estonia with official forecasts, iPad support, widgets, and automated App Store releases.',
				repoUrl: 'https://github.com/Shiaulis/Eesti-Ilm',
				repoLabel: 'App source on GitHub',
			},
			{
				kind: 'Website',
				title: 'Eesti Ilm Website',
				url: 'https://eestiilm.app',
				urlLabel: 'eestiilm.app',
				description:
					'Bilingual product landing page, support flow, and privacy policy built in sync with the app and its translation workflow.',
				repoUrl: 'https://github.com/Shiaulis/Website-eestiilm',
				repoLabel: 'Website source on GitHub',
			},
			{
				kind: 'Design Book',
				title: 'Loojang Design Book',
				url: 'https://eestiilm.app/design/',
				urlLabel: 'eestiilm.app/design',
				description:
					'Living brand and UI guide defining the warm Estonian evening palette, typography, weather symbols, and surface rules across iOS and web.',
				repoUrl: 'https://github.com/Shiaulis/DesignBook-eestiilm',
				repoLabel: 'Design book source on GitHub',
			},
		],
	},
	{
		slug: 'pipedrive',
		title: 'Pipedrive',
		tags: 'iOS · Swift · Team Lead · AI Workflows',
		summary:
			"Eight years (2018–2026) on Pipedrive's native iOS app, the mobile side of the sales CRM, where teams manage deals, contacts, leads and activities on the go. I guided a 5-person engineering team, worked closely with designers and product managers on core features, modernized the app's foundations and brought AI agents into the team's daily work.",
		storyUrl: 'https://apps.apple.com/app/id921456160',
		storyLabel: 'See the app on the App Store',
		note: 'Pipedrive is a trademark of Pipedrive OÜ. Screenshots are from the public iOS app.',
		coverImage: {
			src: '/images/work/pipedrive-cover.jpg',
			alt: 'Two screens of the Pipedrive iOS app, the Focus schedule and the More menu, on a dark green background',
			width: 2400,
			height: 1350,
		},
		artifacts: [
			{
				kind: 'Engineering',
				title: 'Features & Foundations',
				description:
					'Built global search across deals, contacts, leads and activities that stays fast online and keeps working offline, plus lead tracking in the leads inbox. Rewrote the local data storage layer and the synchronization engine to modern standards, so the app works offline and syncs changes reliably once back online.',
			},
			{
				kind: 'AI Workflows',
				title: 'AI Agents for the Team',
				description:
					'Explored AI tools and brought them into the team\'s daily work. Wrote clear agent instructions and reusable skills, reorganized the project structure and set up automated checks, so both AI assistants and teammates from other areas could make changes safely.',
			},
			{
				kind: 'People',
				title: 'Advising & Mentoring',
				description:
					'Acted as the team\'s go-to advisor for architectural decisions, helping teammates design solutions and review plans. Ran 30+ technical interviews, created an internship course from scratch and mentored an intern into a full-time engineer.',
			},
		],
	},
];
