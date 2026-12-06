<script lang="ts">
	import {
		PasswordInput,
		PasswordInputInput,
		PasswordInputToggle
	} from '#lib/registry/ui/password-input/index.js';
</script>

<div class="w-full max-w-xs">
	<PasswordInput disabled>
		<PasswordInputInput value="locked away" aria-label="Password" autocomplete="off" />
		<PasswordInputToggle aria-label="Show password" />
	</PasswordInput>
</div>
