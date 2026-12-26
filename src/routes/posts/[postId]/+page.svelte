<script lang="ts">
	import type { LayoutData } from './$types';
	import Header from '../../../lib/Header.svelte';

	interface Props {
		data: LayoutData;
	}

	let { data }: Props = $props();
	let post = $derived(data.post);
</script>

<Header />

<div class="post">
	<div class="post-date">
		{new Date(post?.date).toLocaleDateString('en-GB', { timeZone: 'UTC' })}
	</div>
	<h1 class="title">{post?.title}</h1>
	<div class="content">{@html post?.content}</div>
</div>
