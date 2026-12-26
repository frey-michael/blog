import type { Component } from 'svelte';
import { render } from 'svelte/server';

interface PostModule {
	default: Component;
	metadata: {
		id: string;
		date: string;
		title: string;
		summary: string;
	};
}

const posts = import.meta.glob<PostModule>('./*.md', { eager: true });

export default Object.values(posts).map(({ default: Post, metadata }) => ({
	id: metadata.id,
	date: metadata.date,
	title: metadata.title,
	summary: metadata.summary,
	content: render(Post).body
}));
