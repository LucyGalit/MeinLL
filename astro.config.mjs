// @ts-check
import { defineConfig } from 'astro/config';
import icon from 'astro-icon';

// https://astro.build/config
export default defineConfig({
	site: 'https://LucyGalit.github.io',
	base: '/MeinLL',
	integrations: [
		icon({
			// Only bundle the Lucide icons we use (keeps builds small)
			include: {
				lucide: ['mail', 'phone', 'map-pin', 'download', 'chevron-down'],
			},
		}),
	],
});
