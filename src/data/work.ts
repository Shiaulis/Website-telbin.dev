export interface WorkArtifact {
	kind: string;
	title: string;
	url: string;
	urlLabel: string;
	description: string;
	repoUrl: string;
	repoLabel: string;
}

export interface WorkProject {
	slug: string;
	title: string;
	tags: string;
	summary: string;
	storyUrl?: string;
	storyLabel?: string;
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
];
