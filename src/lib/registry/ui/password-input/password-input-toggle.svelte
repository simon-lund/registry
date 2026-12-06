<script lang="ts">
	import { tick } from 'svelte';
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import EyeIcon from '@lucide/svelte/icons/eye';
	import EyeOffIcon from '@lucide/svelte/icons/eye-off';
	import { Swap, SwapItem } from '#lib/registry/ui/swap/index.js';
	import { cn, type WithElementRef } from '#lib/utils.js';
	import { getPasswordInputContext } from './context.js';

	/**
	 * PasswordInputToggle: the eye at the end of a PasswordInput's well, a quiet 28px button (44px tall
	 * to touch) in muted ink that shows or hides the password. It is a toggle button: `aria-pressed`
	 * says whether the password is shown, so its name stays the same ("Show password", required, in
	 * your words); a name that flipped to "Hide password" as well would be read as "Hide password,
	 * pressed".
	 *
	 * The eye turns into the struck eye with the Swap's blurred cross-fade (base 220ms). Pressing it
	 * with a mouse or finger does not take focus from the field, and the caret (or the selection)
	 * stays where it was; from the keyboard, focus stays on the toggle.
	 *
	 * @example
	 * <PasswordInputToggle aria-label="Show password" />
	 */
	let {
		ref = $bindable(null),
		class: className,
		onclick,
		onmousedown,
		disabled,
		...restProps
	}: WithElementRef<Omit<HTMLButtonAttributes, 'type' | 'aria-pressed' | 'children'>, HTMLButtonElement> & {
		/** The toggle's name, the same in both states ("Show password"). */
		'aria-label': string;
	} = $props();

	const ctx = getPasswordInputContext();

	// Keep the caret (and the phone keyboard) in the field; keyboard focus still reaches the button.
	function keepFocus(event: MouseEvent & { currentTarget: EventTarget & HTMLButtonElement }) {
		onmousedown?.(event);
		if (ctx.input && document.activeElement === ctx.input) event.preventDefault();
	}

	// Switching the input's type drops its selection (Chromium, Safari): put it back.
	async function toggle(event: MouseEvent & { currentTarget: EventTarget & HTMLButtonElement }) {
		onclick?.(event);
		if (event.defaultPrevented) return;
		const field = ctx.input;
		const focused = !!field && document.activeElement === field;
		const start = field?.selectionStart ?? null;
		const end = field?.selectionEnd ?? null;
		const direction = field?.selectionDirection ?? undefined;
		ctx.visible = !ctx.visible;
		if (!focused || !field || start === null || end === null) return;
		await tick();
		field.focus();
		field.setSelectionRange(start, end, direction);
	}
</script>

<button
	bind:this={ref}
	type="button"
	data-slot="password-input-toggle"
	data-state={ctx.visible ? 'on' : 'off'}
	aria-pressed={ctx.visible}
	disabled={disabled ?? ctx.disabled}
	class={cn(
		'text-muted-foreground relative grid size-7 shrink-0 cursor-pointer place-items-center rounded-md',
		/* 44px tall to touch, 38px wide: it reaches out past the well, never over the field */
		"before:absolute before:-inset-y-2 before:-start-0.5 before:-end-2 before:content-['']",
		'transition-colors duration-(--dur-quick) ease-(--ease-settle)',
		'enabled:hover:bg-accent enabled:hover:text-foreground',
		'focus-visible:ring-ring/50 outline-none focus-visible:ring-3',
		'disabled:cursor-not-allowed',
		'[&_svg]:size-4',
		className
	)}
	onmousedown={keepFocus}
	onclick={toggle}
	{...restProps}
>
	<Swap>
		<SwapItem active={!ctx.visible}><EyeIcon aria-hidden="true" /></SwapItem>
		<SwapItem active={ctx.visible}><EyeOffIcon aria-hidden="true" /></SwapItem>
	</Swap>
</button>
