const form = document.querySelector<HTMLFormElement>('[data-contact-form]');
const submitButton = document.querySelector<HTMLButtonElement>('[data-contact-submit]');
const status = document.querySelector<HTMLElement>('[data-contact-status]');

if (form && submitButton && status) {
	form.addEventListener('submit', async (event) => {
		event.preventDefault();
		const endpoint = form.dataset.endpoint;

		submitButton.disabled = true;
		status.textContent = 'A enviar…';

		// Sem endpoint do Formspree ainda: simula o envio até ligar o serviço de verdade.
		if (!endpoint) {
			await new Promise((resolve) => setTimeout(resolve, 600));
			form.reset();
			status.textContent = 'Mensagem enviada com sucesso.';
			submitButton.disabled = false;
			return;
		}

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