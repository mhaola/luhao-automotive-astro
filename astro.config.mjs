// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
	site: 'https://luhao-automotive.com.br',
	output: 'static',
	trailingSlash: 'never',
	// Endereços curtos usados nos links dos artigos de Insights.
	redirects: {
		'/drive': '/produtos/drive',
		'/demand': '/produtos/demand',
		'/service': '/produtos/service',
		'/qualification': '/produtos/qualification',
		'/intelligence': '/produtos/intelligence',
	},
	integrations: [sitemap()],
});
