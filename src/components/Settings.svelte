<script lang="ts">
	import { getContext } from 'svelte';
	import settingsIcon from '#lib/icons/settings.png';

	const toggle = getContext<() => void>('toggleSettings');
</script>

<button
	class="settings-button"
	onclick={() => {
		toggle();
	}}
>
	<img class="settings-icon" src={settingsIcon} alt="sound" />
</button>

<style>
	.settings-icon {
		width: 25px;
		height: 25px;
	}

	.settings-button {
		background: none;
		border: none;
	}
</style>
