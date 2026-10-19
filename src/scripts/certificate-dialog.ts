const dialog = document.querySelector<HTMLDialogElement>('[data-certificate-dialog]');
const closeButton = document.querySelector<HTMLButtonElement>('[data-dialog-close]');
const dialogTitle = document.querySelector<HTMLElement>('[data-dialog-title]');
const dialogMeta = document.querySelector<HTMLElement>('[data-dialog-meta]');
const dialogImage = document.querySelector<HTMLImageElement>('[data-dialog-image]');
const dialogFrame = document.querySelector<HTMLIFrameElement>('[data-dialog-frame]');
const dialogFile = document.querySelector<HTMLAnchorElement>('[data-dialog-file]');
const dialogVerification = document.querySelector<HTMLAnchorElement>('[data-dialog-verification]');

if (
	dialog &&
	closeButton &&
	dialogTitle &&
	dialogMeta &&
	dialogImage &&
	dialogFrame &&
	dialogFile &&
	dialogVerification
) {
	let triggerToRestore: HTMLButtonElement | null = null;
	const triggers = document.querySelectorAll<HTMLButtonElement>('[data-certificate-trigger]');

	const closeDialog = () => dialog.close();

	triggers.forEach((trigger) => {
		trigger.addEventListener('click', () => {
			triggerToRestore = trigger;
			dialogTitle.textContent = trigger.dataset.title ?? '';
			dialogMeta.textContent = [trigger.dataset.issuer, trigger.dataset.date].filter(Boolean).join(' · ');
			dialogFile.href = trigger.dataset.file ?? '#';

			const verification = trigger.dataset.verification;
			dialogVerification.hidden = !verification;
			if (verification) dialogVerification.href = verification;

			if (trigger.dataset.format === 'PDF') {
				dialogImage.hidden = true;
				dialogImage.removeAttribute('src');
				dialogFrame.hidden = false;
				dialogFrame.src = trigger.dataset.file ?? '';
			} else {
				dialogFrame.hidden = true;
				dialogFrame.removeAttribute('src');
				dialogImage.alt = `Certificado: ${trigger.dataset.title ?? ''}`;
				dialogImage.src = trigger.dataset.file ?? '';
				dialogImage.hidden = false;
			}

			dialog.showModal();
			closeButton.focus();
		});
	});

	closeButton.addEventListener('click', closeDialog);
	dialog.addEventListener('click', (event) => {
		if (event.target === dialog) closeDialog();
	});
	dialog.addEventListener('close', () => {
		dialogFrame.removeAttribute('src');
		triggerToRestore?.focus();
	});
}