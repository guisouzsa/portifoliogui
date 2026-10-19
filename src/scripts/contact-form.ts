const form = document.querySelector<HTMLFormElement>('[data-contact-form]');
const submitButton = document.querySelector<HTMLButtonElement>('[data-contact-submit]');
const status = document.querySelector<HTMLElement>('[data-contact-status]');

if (form && submitButton && status) {
	form.addEventListener('submit', async (event) => {
		event.preventDefault();
		const endpoint = form.dataset.endpoint;
		if (!endpoint) {
			status.textContent = 'O formulário ainda não está ligado a um serviço. Envia um email pelo link ao lado.';
			return;
		}

		submitButton.disabled = true;
		status.textContent = 'A enviar…';

		try {
			const response = await fetch(endpoint, {
				method: 'POST',
				body: new FormData(form),
				headers: { Accept: 'application/json' },
			});

			if (!response.ok) throw new Error(`Form submission failed: ${response.status}`);

			form.reset();
			status.textContent = 'Mensagem enviada com sucesso.';
		} catch {
			status.textContent = 'Não foi possível enviar. Verifica a ligação ou usa o email direto.';
		} finally {
			submitButton.disabled = false;
		}
	});
}