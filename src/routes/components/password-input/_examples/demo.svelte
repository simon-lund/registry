<script lang="ts">
	import {
		PasswordInput,
		PasswordInputInput,
		PasswordInputToggle,
		PasswordInputCapsLock
	} from '#lib/registry/ui/password-input/index.js';

	let password = $state('correct horse battery staple');
</script>

<div class="flex w-full max-w-xs flex-col gap-2">
	<label for="demo-password" class="text-sm font-medium">Password</label>
	<PasswordInput>
		<PasswordInputInput id="demo-password" bind:value={password} autocomplete="current-password" />
		<PasswordInputToggle aria-label="Show password" />
	</PasswordInput>
	<PasswordInputCapsLock for="demo-password">Caps Lock is on</PasswordInputCapsLock>
</div>
