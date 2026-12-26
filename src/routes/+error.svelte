<script lang="ts">
	import { page } from '$app/state';
	import Header from '$lib/Header.svelte';

	const title = $derived(page.status === 404 ? 'Page not found' : 'Something went wrong');
</script>

<svelte:head>
	<title>{page.status} — {title} | Memory Dump</title>
</svelte:head>

<Header />
<main class="post">
	<h1 class="title">{page.status} — {title}</h1>
	<div class="content">
		{#if page.status === 404}
			<p>The page you’re looking for may have moved or the link may be incorrect.</p>
		{:else}
			<p>Please try again later.</p>
		{/if}
		<a href="/">← Back to all posts</a>
	</div>
</main>
