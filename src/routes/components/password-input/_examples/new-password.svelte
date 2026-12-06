<script lang="ts">
	import { Button } from '#lib/registry/ui/button/index.js';
	import {
		PasswordInput,
		PasswordInputInput,
		PasswordInputToggle
	} from '#lib/registry/ui/password-input/index.js';
</script>

<form class="flex w-full max-w-xs flex-col gap-2" onsubmit={(e) => e.preventDefault()}>
	<label for="set-password" class="text-sm font-medium">New password</label>
	<PasswordInput>
		<PasswordInputInput
			id="set-password"
			autocomplete="new-password"
			required
			minlength={12}
			aria-describedby="set-password-hint"
		/>
		<PasswordInputToggle aria-label="Show password" />
	</PasswordInput>
	<p id="set-password-hint" class="text-muted-foreground text-xs">At least 12 characters.</p>
	<Button type="submit" size="sm" class="mt-2 self-start">Set password</Button>
</form>
