<script lang="ts">
	let { post } = $props();
</script>

<a class="post-tile" href="posts/{post.id}">
	<div class="title">
		{post.title}
	</div>
	<div class="summary">
		{post.summary}
	</div>
</a>
