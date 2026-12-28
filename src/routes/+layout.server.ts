import posts from '#lib/server/posts/index.ts';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = () => ({
	posts: [...posts].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
});
