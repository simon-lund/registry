<script lang="ts">
	import {
		Plate,
		PlateStage,
		PlateSection,
		PlateInstall,
		PlateExample,
		PlateApi,
		PlatePart,
		PlateProps,
		PlateProp,
		PlateMeasures,
		PlateMeasure,
		PlateCode
	} from '#lib/book/plate/index.js';
	import { examples, files, type Source } from '#lib/book/examples.js';
	import type { Component } from 'svelte';
	import meta from '#lib/registry/ui/password-input/meta.json';

	const example = examples(
		import.meta.glob<Component>('./_examples/*.svelte', { eager: true, import: 'default' }),
		import.meta.glob<Source>('./_examples/*.svelte', { eager: true, import: 'default', query: '?highlight' })
	);
	const source = files(
		import.meta.glob<Source>('/src/lib/registry/ui/password-input/*.{svelte,ts}', { eager: true, import: 'default', query: '?highlight' })
	);
	const usage = example('usage');
</script>

<Plate name="password-input" title="Password input">
	<PlateStage example={example('demo')} />

	<PlateSection title="Installation">
		<PlateInstall name="password-input" dependencies={meta.dependencies} needs={meta.registryDependencies} files={source} />
	</PlateSection>

	<PlateSection title="Usage">
		<PlateCode code={usage.code} html={usage.html} label="usage" />
	</PlateSection>

	<PlateExample title="New password" example={example('new-password')}>
		Set <code>autocomplete="new-password"</code> so a password manager offers to make one, and
		<code>autocomplete="current-password"</code> to sign in. Without an <code>aria-invalid</code>
		of yours, the browser's validation rings the well once the field was left wrong or a submit was
		tried.
	</PlateExample>

	<PlateExample title="Caps Lock" example={example('caps-lock')}>
		Put <code>PasswordInputCapsLock</code> under the well, with <code>for</code> set to the field's
		<code>id</code>. It shows while Caps Lock is on and the field has focus. Here
		<code>capsLock</code> is set, to show the line.
	</PlateExample>

	<PlateExample title="Invalid" example={example('invalid')}>
		Set <code>aria-invalid</code> on the field to own the state, and name the message in
		<code>aria-describedby</code>.
	</PlateExample>

	<PlateExample title="Disabled" example={example('disabled')}>
		Set <code>disabled</code> on <code>PasswordInput</code>. The field and the toggle both turn off.
	</PlateExample>

	<PlateSection title="Keyboard">
		<p>The field and then the toggle are in the tab order.</p>
		<ul class="m-0 flex list-disc flex-col gap-1 pl-5">
			<li><code>Space</code> or <code>Enter</code> on the toggle shows or hides the password. Focus stays on the toggle.</li>
			<li>A click or tap on the toggle leaves focus and the caret, or the selection, in the field.</li>
		</ul>
	</PlateSection>

	<PlateSection title="API Reference">
		<PlateApi>
			<PlatePart name="PasswordInput">
				<p>The well. It holds the field and the toggle and shares their state. Also exported as <code>Root</code>.</p>
				<PlateProps>
					<PlateProp name="visible" type="boolean" default="false" bindable>Whether the password is shown as text.</PlateProp>
					<PlateProp name="capsLock" type="boolean" default="false" bindable>Whether Caps Lock is on while the field has focus. Read it for a message of your own.</PlateProp>
					<PlateProp name="disabled" type="boolean" default="false">Turns off the field and the toggle.</PlateProp>
					<PlateProp name="ref" type="HTMLDivElement | null" default="null" bindable />
					<PlateProp name="class" type="string" />
				</PlateProps>
			</PlatePart>
			<PlatePart name="PasswordInputInput">
				<p>The field: <code>type="password"</code> until shown, then text with autocorrect, autocapitalize and spellcheck off. Other attributes go to the <code>input</code>. Also exported as <code>Input</code>.</p>
				<PlateProps>
					<PlateProp name="value" type="string" bindable />
					<PlateProp name="autocomplete" type={`"current-password" | "new-password" | …`}>Tells a password manager whether to fill or to make one.</PlateProp>
					<PlateProp name="aria-invalid" type={`"true" | "false"`}>Owns the invalid state; left out, the browser's validation does.</PlateProp>
					<PlateProp name="disabled" type="boolean">Defaults to the well's <code>disabled</code>.</PlateProp>
					<PlateProp name="ref" type="HTMLInputElement | null" default="null" bindable />
					<PlateProp name="class" type="string" />
				</PlateProps>
			</PlatePart>
			<PlatePart name="PasswordInputToggle">
				<p>The eye. A toggle button: <code>aria-pressed</code> says whether the password is shown. Also exported as <code>Toggle</code>.</p>
				<PlateProps>
					<PlateProp name="aria-label" type="string">Required. Its name, the same in both states ("Show password").</PlateProp>
					<PlateProp name="disabled" type="boolean">Defaults to the well's <code>disabled</code>.</PlateProp>
					<PlateProp name="ref" type="HTMLButtonElement | null" default="null" bindable />
					<PlateProp name="class" type="string" />
				</PlateProps>
			</PlatePart>
			<PlatePart name="PasswordInputCapsLock">
				<p>The line under the well while Caps Lock is on in its field, read out once through a live region. Its children are the words. Also exported as <code>CapsLock</code>.</p>
				<PlateProps>
					<PlateProp name="for" type="string">Required. The <code>id</code> of the field it watches.</PlateProp>
					<PlateProp name="capsLock" type="boolean" default="false" bindable>Whether Caps Lock is on in that field. Set it to show the line.</PlateProp>
					<PlateProp name="ref" type="HTMLParagraphElement | null" default="null" bindable />
					<PlateProp name="class" type="string" />
				</PlateProps>
			</PlatePart>
		</PlateApi>
	</PlateSection>

	<PlateSection title="Measurements">
		<PlateMeasures>
			<PlateMeasure label="Height" value="32px (h-8), as the Input" />
			<PlateMeasure label="Padding" value="10px before the text, 2px after the toggle" />
			<PlateMeasure label="Text" value="16px, from md 14px" />
			<PlateMeasure label="Radius" value="8px (--radius)" />
			<PlateMeasure label="Toggle" value="28px, 16px icon; 44px tall and 38px wide to touch, never over the field" />
			<PlateMeasure label="Eye swap" value="220ms (--dur-base) on --ease-settle, 4px blur" />
			<PlateMeasure label="Caps Lock line" value="12px text, 14px glyph; in over 140ms (--dur-quick) with a 4px rise, out at once" />
			<PlateMeasure label="Focus ring" value="3px ring at 50 %, border to ring" />
			<PlateMeasure label="Disabled" value="50% opacity" />
		</PlateMeasures>
	</PlateSection>
</Plate>
