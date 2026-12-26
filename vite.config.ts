import adapter from '@sveltejs/adapter-cloudflare';
import { sveltekit } from '@sveltejs/kit/vite';
import { mdsvex } from 'mdsvex';
import { defineConfig } from 'vite';
import Prism from 'prismjs';
import 'prismjs/components/prism-java.js';
import 'prismjs/components/prism-python.js';

export default defineConfig({
	plugins: [
		mdsvex({
			extensions: ['.svx', '.md'],
			math: { renderer: 'katex' },
			highlight(code, { lang }) {
				if (!Object.hasOwn(Prism.languages, lang)) return null;
				const html = Prism.highlight(code, Prism.languages[lang], lang);
				return `<pre class="language-${lang}"><code class="language-${lang}">${html}</code></pre>`;
			}
		}),
		sveltekit({ adapter: adapter() })
	]
});
