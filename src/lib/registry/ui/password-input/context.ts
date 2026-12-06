import { getContext, setContext } from 'svelte';

// What the parts of one PasswordInput share: whether the password is shown, whether Caps Lock is
// on while typing in it, and the field, so the toggle can keep its caret.
export type PasswordInputContext = {
	visible: boolean;
	capsLock: boolean;
	readonly disabled: boolean;
	input: HTMLInputElement | null;
};

const KEY = Symbol('password-input');

export function setPasswordInputContext(ctx: PasswordInputContext) {
	setContext(KEY, ctx);
}

export function getPasswordInputContext(): PasswordInputContext {
	const ctx = getContext<PasswordInputContext | undefined>(KEY);
	if (!ctx) throw new Error('PasswordInput parts must sit inside a PasswordInput.');
	return ctx;
}
