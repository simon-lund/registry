<script lang="ts">
	import {
		PasswordInput,
		PasswordInputInput,
		PasswordInputToggle
	} from '#lib/registry/ui/password-input/index.js';
</script>

<div class="flex w-full max-w-xs flex-col gap-2">
	<label for="invalid-password" class="text-sm font-medium">Password</label>
	<PasswordInput>
		<PasswordInputInput
			id="invalid-password"
			value="hunter2"
			autocomplete="off"
			aria-invalid="true"
			aria-describedby="invalid-password-message"
		/>
		<PasswordInputToggle aria-label="Show password" />
	</PasswordInput>
	<p id="invalid-password-message" class="text-destructive text-xs">That password is not right.</p>
</div>
