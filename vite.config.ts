import adapter from '@sveltejs/adapter-netlify';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vitest/config';

export default defineConfig({
	plugins: [
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},

			// See https://svelte.dev/docs/kit/adapter-netlify for more information.
			adapter: adapter({
				// if true, will create a Netlify Edge Function rather
				// than using standard Node-based functions
				edge: false,

				// if true, will split your app into multiple functions
				// instead of creating a single one for the entire app.
				// if `edge` is true, this option cannot be used
				split: false
			})
		})
	],
	test: {
		include: ['src/**/*.{test,spec}.{js,ts}']
	}
});
