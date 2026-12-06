<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import ArrowBigUpDashIcon from '@lucide/svelte/icons/arrow-big-up-dash';
	import { cn, type WithElementRef } from '#lib/utils.js';

	/**
	 * PasswordInputCapsLock: a quiet line under a PasswordInput while Caps Lock is on and its field
	 * has focus: the Caps Lock glyph and your words ("Caps Lock is on"), in the muted 12px of a hint,
	 * arriving with a 4px rise and a fade, gone at once. It sits outside the well, so the password
	 * keeps the well's whole width: put it after the PasswordInput and point `for` at the field's
	 * `id` (as a label's `for`). It reads Caps Lock from the keys typed in that field and forgets it
	 * when the field loses focus (`bind:capsLock` reads it; setting it shows the line, as in a
	 * demo). Announced politely: an always-present live region (`role="status"`) says the words
	 * when it turns on.
	 *
	 * @example
	 * <PasswordInputCapsLock for="pw">Caps Lock is on</PasswordInputCapsLock>
	 */
	let {
		ref = $bindable(null),
		capsLock = $bindable(false),
		for: forId,
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLParagraphElement>, HTMLParagraphElement> & {
		/** The `id` of the PasswordInputInput it watches. */
		for: string;
		/** Whether Caps Lock is on while that field has focus (written by the field; bindable). */
		capsLock?: boolean;
	} = $props();

	// Caps Lock: read on both key events (the Caps Lock key's own keydown reports the old state in
	// some browsers), forgotten when the field loses focus.
	$effect(() => {
		const field = document.getElementById(forId);
		if (!field) return;
		const read = (event: KeyboardEvent) => {
			if (typeof event.getModifierState !== 'function') return;
			capsLock = event.getModifierState('CapsLock');
		};
		const forget = () => (capsLock = false);
		field.addEventListener('keydown', read);
		field.addEventListener('keyup', read);
		field.addEventListener('blur', forget);
		return () => {
			field.removeEventListener('keydown', read);
			field.removeEventListener('keyup', read);
			field.removeEventListener('blur', forget);
		};
	});
</script>

{#if capsLock}
	<!-- Seen, not read: the live region below says it, once. -->
	<p
		bind:this={ref}
		data-slot="password-input-caps-lock"
		aria-hidden="true"
		class={cn(
			'text-muted-foreground flex items-center gap-1.5 text-xs select-none',
			'transition-[opacity,translate] duration-(--dur-quick) ease-(--ease-settle) motion-safe:starting:translate-y-1 starting:opacity-0',
			className
		)}
		{...restProps}
	>
		<ArrowBigUpDashIcon class="size-3.5 shrink-0" aria-hidden="true" />
		<span>{@render children?.()}</span>
	</p>
{/if}
<!-- Out of the flow (sr-only is absolute), so it adds no gap while empty. -->
<span role="status" class="sr-only">
	{#if capsLock}{@render children?.()}{/if}
</span>
