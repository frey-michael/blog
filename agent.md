# Personal blog

This SvelteKit blog uses Svelte 5, TypeScript, and mdsvex. The production build targets Cloudflare.

- Edit pages and server loaders in `src/routes/`, shared components in `src/lib/`, and global styles in `src/themes/`.
- Run `npm ci` to install dependencies and `npm run dev` to start Vite.
- Run `npm run check`, `npm run lint`, and `npm run build` to validate code changes. There is no dedicated test script.
- Use Prettier on changed files. `npm run format` rewrites the whole repository.

## Adding a post

Vite automatically includes every `.md` file in `src/lib/server/posts/`. The root layout sorts posts newest first.

1. Create `src/lib/server/posts/postN.md` using the next number. Follow the existing front matter with a unique UUID for `id`, a `YYYY-MM-DD` date, a title, and a summary.
2. Put images in `static/img/postN/` and reference them as `/img/postN/filename.png`.
3. Check the homepage tile and follow its link to verify the article and images. Keep published IDs stable because they determine the URL (`/posts/<id>`).
