import { gsap } from 'gsap';

const button = document.querySelector<HTMLButtonElement>('[data-artifact-button]');
const panel = document.querySelector<HTMLElement>('[data-code-panel]');
const fileName = document.querySelector<HTMLElement>('[data-code-file]');
const stateNumber = document.querySelector<HTMLElement>('[data-state-number]');
const stateName = document.querySelector<HTMLElement>('[data-state-name]');

if (button && panel && fileName && stateNumber && stateName) {
	const snippets = gsap.utils.toArray<HTMLElement>('[data-code-snippet]', panel);
	const bar = panel.querySelector<HTMLElement>('[data-code-bar]');
	const rest = { rotationX: 10, rotationY: -16 };
	const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
	let activeState = 0;
	let hovering = false;
	let drag: { x: number; y: number; rotationX: number; rotationY: number; moved: boolean } | null = null;
	let suppressClick = false;

	const context = gsap.context(() => {});
	const linesOf = (index: number) => gsap.utils.toArray<HTMLElement>('[data-code-line]', snippets[index]);

	// O recorte fica no texto interno: clip-path na própria linha 3D faz o Chrome escondê-la.
	const typeCode = (delay = 0) => {
		if (reducedMotion.matches) return;
		context.add(() => {
			gsap.fromTo(
				gsap.utils.toArray<HTMLElement>('[data-code-text]', snippets[activeState]),
				{ clipPath: 'inset(0 100% 0 0)' },
				{ clipPath: 'inset(0 0% 0 0)', duration: 0.4, delay, stagger: 0.1, ease: 'steps(16)', overwrite: true, clearProps: 'clipPath' },
			);
		});
	};

	// No hover as linhas soltam-se do painel em profundidade.
	const liftLines = (lifted: boolean) => {
		if (reducedMotion.matches) return;
		context.add(() => {
			gsap.to(linesOf(activeState), {
				z: (index) => (lifted ? 16 + index * 7 : 0),
				duration: lifted ? 0.6 : 0.5,
				stagger: lifted ? 0.03 : 0,
				ease: lifted ? 'back.out(2.2)' : 'power3.out',
				overwrite: 'auto',
			});
			if (bar) gsap.to(bar, { z: lifted ? 10 : 0, duration: 0.5, ease: 'power3.out', overwrite: 'auto' });
		});
	};

	const rotateTo = (rotationX: number, rotationY: number, vars: gsap.TweenVars = {}) => {
		context.add(() => {
			gsap.to(panel, { rotationX, rotationY, duration: 0.6, ease: 'power3.out', overwrite: 'auto', ...vars });
		});
	};

	const changeState = () => {
		if (suppressClick) {
			suppressClick = false;
			return;
		}

		snippets[activeState].hidden = true;
		gsap.set(linesOf(activeState), { z: 0 });
		activeState = (activeState + 1) % snippets.length;
		snippets[activeState].hidden = false;

		const file = snippets[activeState].dataset.file ?? '';
		fileName.textContent = file;
		stateNumber.textContent = String(activeState + 1).padStart(2, '0');
		stateName.textContent = file.toUpperCase();

		typeCode();
		if (hovering) liftLines(true);
		if (!reducedMotion.matches) {
			context.add(() => {
				gsap.fromTo(panel, { scale: 0.92 }, { scale: 1, duration: 0.9, ease: 'elastic.out(1, 0.4)', overwrite: false });
			});
		}
	};

	const tiltWithPointer = (event: PointerEvent) => {
		if (reducedMotion.matches) return;

		if (drag) {
			const dx = event.clientX - drag.x;
			const dy = event.clientY - drag.y;
			if (Math.abs(dx) + Math.abs(dy) > 5) drag.moved = true;
			rotateTo(drag.rotationX - dy * 0.45, drag.rotationY + dx * 0.6, { duration: 0.35 });
			return;
		}

		if (event.pointerType !== 'mouse') return;
		const bounds = button.getBoundingClientRect();
		const x = (event.clientX - bounds.left) / bounds.width - 0.5;
		const y = (event.clientY - bounds.top) / bounds.height - 0.5;
		rotateTo(rest.rotationX - y * 60, rest.rotationY + x * 80);
	};

	const startDrag = (event: PointerEvent) => {
		if (reducedMotion.matches || event.button !== 0) return;
		drag = {
			x: event.clientX,
			y: event.clientY,
			rotationX: Number(gsap.getProperty(panel, 'rotationX')),
			rotationY: Number(gsap.getProperty(panel, 'rotationY')),
			moved: false,
		};
		button.setPointerCapture(event.pointerId);
	};

	// Ao soltar, o painel volta à pose de repouso pelo caminho mais curto, com efeito elástico.
	const endDrag = (event: PointerEvent) => {
		if (!drag) return;
		suppressClick = drag.moved;
		drag = null;
		if (button.hasPointerCapture(event.pointerId)) button.releasePointerCapture(event.pointerId);

		const wrap = (value: number, target: number) => value - 360 * Math.round((value - target) / 360);
		gsap.set(panel, {
			rotationX: wrap(Number(gsap.getProperty(panel, 'rotationX')), rest.rotationX),
			rotationY: wrap(Number(gsap.getProperty(panel, 'rotationY')), rest.rotationY),
		});
		rotateTo(rest.rotationX, rest.rotationY, { duration: 1.4, ease: 'elastic.out(1, 0.35)' });
	};

	const enter = () => {
		hovering = true;
		liftLines(true);
	};

	const leave = () => {
		hovering = false;
		liftLines(false);
		if (!drag) rotateTo(rest.rotationX, rest.rotationY, { duration: 1.1, ease: 'elastic.out(1, 0.4)' });
	};

	gsap.set(panel, rest);
	typeCode(0.6);

	button.addEventListener('click', changeState);
	button.addEventListener('pointerenter', enter);
	button.addEventListener('pointermove', tiltWithPointer);
	button.addEventListener('pointerleave', leave);
	button.addEventListener('pointerdown', startDrag);
	button.addEventListener('pointerup', endDrag);
	button.addEventListener('pointercancel', endDrag);

	const cleanup = () => {
		button.removeEventListener('click', changeState);
		button.removeEventListener('pointerenter', enter);
		button.removeEventListener('pointermove', tiltWithPointer);
		button.removeEventListener('pointerleave', leave);
		button.removeEventListener('pointerdown', startDrag);
		button.removeEventListener('pointerup', endDrag);
		button.removeEventListener('pointercancel', endDrag);
		context.revert();
	};

	document.addEventListener('astro:before-swap', cleanup, { once: true });
}
