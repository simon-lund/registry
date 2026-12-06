<script lang="ts">
	import type { HTMLInputAttributes } from 'svelte/elements';
	import { cn, type WithElementRef } from '#lib/utils.js';
	import { getPasswordInputContext } from './context.js';
	import { userInvalid } from './user-invalid.js';

	/**
	 * PasswordInputInput: the field of a PasswordInput, `type="password"` until the toggle shows it
	 * as text. While shown, autocapitalize, autocorrect and spellcheck stay off, so a phone keyboard
	 * never "corrects" a password. The browser's own reveal eye (Edge) is hidden: the toggle is the
	 * one way to see it.
	 *
	 * Without an `aria-invalid` of yours it follows the browser's validation, as the Textarea does.
	 *
	 * Pass `autocomplete`: `current-password` to sign in, `new-password` to set one (password
	 * managers then offer to fill or to generate). Give it an `id` for the label's `for`.
	 *
	 * @example
	 * <PasswordInputInput id="pw" bind:value autocomplete="new-password" aria-describedby="pw-hint" />
	 */
	let {
		ref = $bindable(null),
		value = $bindable(),
		class: className,
		disabled,
		onkeydown,
		onkeyup,
		onblur,
		...restProps
	}: WithElementRef<Omit<HTMLInputAttributes, 'type' | 'files'>, HTMLInputElement> = $props();

	const ctx = getPasswordInputContext();

	$effect(() => {
		ctx.input = ref;
		return () => {
			if (ctx.input === ref) ctx.input = null;
		};
	});

	// Caps Lock: read on both key events (the Caps Lock key's own keydown reports the old state in
	// some browsers), forgotten when the field loses focus.
	function readCapsLock(event: KeyboardEvent) {
		if (typeof event.getModifierState !== 'function') return;
		ctx.capsLock = event.getModifierState('CapsLock');
	}
</script>

<input
	bind:this={ref}
	bind:value
	data-slot="password-input-input"
	type={ctx.visible ? 'text' : 'password'}
	autocapitalize="off"
	autocorrect="off"
	spellcheck={false}
	disabled={disabled ?? ctx.disabled}
	class={cn(
		'h-full w-full min-w-0 flex-1 rounded-s-[calc(var(--radius-lg)-1px)] bg-transparent ps-2.5 text-foreground outline-none',
		'placeholder:text-muted-foreground disabled:cursor-not-allowed',
		'[&::-ms-clear]:hidden [&::-ms-reveal]:hidden',
		/* autofilled: the well's own ground over the browser's yellow or blue */
		'autofill:shadow-[inset_0_0_0_100vmax_var(--background)] autofill:[-webkit-text-fill-color:var(--foreground)]',
		'dark:autofill:shadow-[inset_0_0_0_100vmax_color-mix(in_oklab,var(--input)_30%,var(--background))]',
		className
	)}
	onkeydown={(event) => {
		readCapsLock(event);
		onkeydown?.(event);
	}}
	onkeyup={(event) => {
		readCapsLock(event);
		onkeyup?.(event);
	}}
	onblur={(event) => {
		ctx.capsLock = false;
		onblur?.(event);
	}}
	{@attach restProps['aria-invalid'] === undefined ? userInvalid : undefined}
	{...restProps}
/>
