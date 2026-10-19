import { gsap } from 'gsap';

const button = document.querySelector<HTMLButtonElement>('[data-artifact-button]');
const shape = document.querySelector<HTMLElement>('[data-artifact-shape]');
const stateNumber = document.querySelector<HTMLElement>('[data-state-number]');
const stateName = document.querySelector<HTMLElement>('[data-state-name]');

if (button && shape && stateNumber && stateName) {
	const states = ['ORIGEM', 'DESLOCAMENTO', 'EXPANSÃO'];
	const rotations = [0, 65, 180];
	const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
	let activeState = 0;

	const context = gsap.context(() => {
		if (!reducedMotion.matches) {
			gsap.from('[data-reveal]', {
				y: 16,
				autoAlpha: 0,
				duration: 0.7,
				stagger: 0.09,
				ease: 'power2.out',
			});
		}
	});

	const changeState = () => {
		activeState = (activeState + 1) % states.length;
		stateNumber.textContent = String(activeState + 1).padStart(2, '0');
		stateName.textContent = states[activeState];
		context.add(() => {
			gsap.to(shape, {
				rotation: rotations[activeState],
				scale: activeState === 2 ? 1.12 : 1,
				duration: reducedMotion.matches ? 0 : 0.65,
				ease: 'power3.inOut',
				overwrite: true,
			});
		});
	};

	const tiltWithPointer = (event: PointerEvent) => {
		if (reducedMotion.matches || event.pointerType !== 'mouse') return;

		const bounds = button.getBoundingClientRect();
		const x = (event.clientX - bounds.left) / bounds.width - 0.5;
		const y = (event.clientY - bounds.top) / bounds.height - 0.5;

		context.add(() => {
			gsap.to(shape, {
				rotationX: y * -12,
				rotationY: x * 14,
				duration: 0.45,
				ease: 'power2.out',
				overwrite: 'auto',
			});
		});
	};

	const resetTilt = () => {
		context.add(() => {
			gsap.to(shape, {
				rotationX: 0,
				rotationY: 0,
				duration: reducedMotion.matches ? 0 : 0.55,
				ease: 'power2.out',
				overwrite: 'auto',
			});
		});
	};

	button.addEventListener('click', changeState);
	button.addEventListener('pointermove', tiltWithPointer);
	button.addEventListener('pointerleave', resetTilt);

	const cleanup = () => {
		button.removeEventListener('click', changeState);
		button.removeEventListener('pointermove', tiltWithPointer);
		button.removeEventListener('pointerleave', resetTilt);
		context.revert();
	};

	document.addEventListener('astro:before-swap', cleanup, { once: true });
}