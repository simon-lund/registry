<script lang="ts">
	import {
		PasswordInput,
		PasswordInputInput,
		PasswordInputToggle,
		PasswordInputCapsLock
	} from '#lib/registry/ui/password-input/index.js';

	let password = $state('');
</script>

<label for="password">Password</label>
<PasswordInput>
	<PasswordInputInput id="password" bind:value={password} autocomplete="current-password" />
	<PasswordInputToggle aria-label="Show password" />
</PasswordInput>
<PasswordInputCapsLock for="password">Caps Lock is on</PasswordInputCapsLock>
