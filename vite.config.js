import adapter from '@sveltejs/adapter-auto';
import preprocess from 'svelte-preprocess';
import { sveltekit } from '@sveltejs/kit/vite';

/** @type {import('vite').UserConfig} */ const config = {
  plugins: [
    sveltekit({
      // Consult https://github.com/sveltejs/svelte-preprocess
      // for more information about preprocessors
      preprocess: [preprocess({ postcss: true })],
      adapter: adapter(),
    }),
  ],
  test: { include: ['src/**/*.{test,spec}.{js,ts}'] },
};

export default config;
