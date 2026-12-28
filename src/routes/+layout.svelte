<script lang="ts">
	import 'katex/dist/katex.min.css';
	import '../themes/main.css';
	import '../themes/prism-atom-dark.css';
	interface Props {
		children?: import('svelte').Snippet;
	}

	let { children }: Props = $props();
</script>

{@render children?.()}
