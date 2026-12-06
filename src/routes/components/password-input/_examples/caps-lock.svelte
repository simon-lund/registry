<script lang="ts">
	import {
		PasswordInput,
		PasswordInputInput,
		PasswordInputToggle,
		PasswordInputCapsLock
	} from '#lib/registry/ui/password-input/index.js';

	// On here, to show the line; in an app the field sets it as you type.
	let capsLock = $state(true);
</script>

<div class="flex w-full max-w-xs flex-col gap-2">
	<label for="caps-password" class="text-sm font-medium">Password</label>
	<PasswordInput>
		<PasswordInputInput id="caps-password" value="HUNTER2" autocomplete="off" />
		<PasswordInputToggle aria-label="Show password" />
	</PasswordInput>
	<PasswordInputCapsLock for="caps-password" bind:capsLock>Caps Lock is on</PasswordInputCapsLock>
</div>
