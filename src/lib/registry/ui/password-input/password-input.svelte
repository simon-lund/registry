<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn, type WithElementRef } from '#lib/utils.js';
	import { setPasswordInputContext } from './context.js';

	/**
	 * PasswordInput: a password field with a way to see what you typed. The well is drawn as the
	 * stock Input (32px, the ring on focus) and holds a PasswordInputInput and, at its end, a
	 * PasswordInputToggle (the eye). PasswordInputCapsLock, under the well (`for` the field's id),
	 * says that Caps Lock is on while you type.
	 *
	 * State: `visible` (bindable) is whether the password is shown; `capsLock` (bindable, read it) is
	 * whether Caps Lock is on while the field has focus, for a message of your own instead of
	 * PasswordInputCapsLock. `disabled` dims the well and turns off both the field and the toggle.
	 * `aria-invalid="true"` on the field rings the well in destructive, as the Input; without one,
	 * the browser's validation (`required`, `minlength`, `pattern`) rings it once the field was left
	 * wrong or a submit was tried.
	 *
	 * A press on the well's padding puts the caret in the field.
	 *
	 * @example
	 * <label for="pw">Password</label>
	 * <PasswordInput>
	 *   <PasswordInputInput id="pw" bind:value autocomplete="current-password" />
	 *   <PasswordInputToggle aria-label="Show password" />
	 * </PasswordInput>
	 * <PasswordInputCapsLock for="pw">Caps Lock is on</PasswordInputCapsLock>
	 */
	let {
		ref = $bindable(null),
		visible = $bindable(false),
		capsLock = $bindable(false),
		disabled = false,
		class: className,
		children,
		onmousedown,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLDivElement>, HTMLDivElement> & {
		/** Whether the password is shown as text. */
		visible?: boolean;
		/** Whether Caps Lock is on while the field has focus (written by the field). */
		capsLock?: boolean;
		disabled?: boolean;
	} = $props();

	let input = $state<HTMLInputElement | null>(null);

	setPasswordInputContext({
		get visible() {
			return visible;
		},
		set visible(v) {
			visible = v;
		},
		get capsLock() {
			return capsLock;
		},
		set capsLock(v) {
			capsLock = v;
		},
		get disabled() {
			return disabled;
		},
		get input() {
			return input;
		},
		set input(el) {
			input = el;
		}
	});

	// A press on the well itself (its padding, not the field or the toggle) puts the caret in the field.
	function focusField(event: MouseEvent & { currentTarget: EventTarget & HTMLDivElement }) {
		onmousedown?.(event);
		if (event.defaultPrevented || event.target !== event.currentTarget) return;
		if (!input || input.disabled) return;
		event.preventDefault();
		input.focus();
	}
</script>

<div
	bind:this={ref}
	data-slot="password-input"
	data-disabled={disabled ? '' : undefined}
	data-visible={visible ? '' : undefined}
	role="group"
	class={cn(
		'border-input dark:bg-input/30 flex h-8 w-full min-w-0 items-center gap-0.5 rounded-lg border bg-transparent pe-0.5 text-base transition-colors md:text-sm',
		/* the ring follows the field, not the toggle, which draws its own */
		'has-[[data-slot=password-input-input]:focus-visible]:border-ring has-[[data-slot=password-input-input]:focus-visible]:ring-ring/50 has-[[data-slot=password-input-input]:focus-visible]:ring-3',
		'has-[[data-slot=password-input-input][aria-invalid=true]]:border-destructive has-[[data-slot=password-input-input][aria-invalid=true]]:ring-destructive/20 has-[[data-slot=password-input-input][aria-invalid=true]]:ring-3',
		'dark:has-[[data-slot=password-input-input][aria-invalid=true]]:border-destructive/50 dark:has-[[data-slot=password-input-input][aria-invalid=true]]:ring-destructive/40',
		'data-disabled:bg-input/50 dark:data-disabled:bg-input/80 data-disabled:cursor-not-allowed data-disabled:opacity-50',
		className
	)}
	onmousedown={focusField}
	{...restProps}
>
	{@render children?.()}
</div>
