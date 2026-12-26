import { error } from '@sveltejs/kit';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async ({ params, parent }) => {
	const { posts } = await parent();
	const post = posts.find((p) => p.id === params.postId);
	if (!post) error(404, 'Post not found');

	return { post };
};
