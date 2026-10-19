import { gsap } from 'gsap';

const targets = document.querySelectorAll<HTMLElement>('[data-reveal]');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (!reducedMotion.matches && 'IntersectionObserver' in window && targets.length > 0) {
	const context = gsap.context(() => {});
	const observer = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				if (!entry.isIntersecting) return;

				context.add(() => {
					gsap.fromTo(
						entry.target,
						{ autoAlpha: 0, x: 12 },
						{
							autoAlpha: 1,
							x: 0,
							duration: 0.48,
							ease: 'power2.out',
							clearProps: 'opacity,visibility,transform',
						},
					);
				});
				observer.unobserve(entry.target);
			});
		},
		{ threshold: 0.12, rootMargin: '0px 0px -36px 0px' },
	);

	targets.forEach((target) => observer.observe(target));
	document.addEventListener(
		'astro:before-swap',
		() => {
			observer.disconnect();
			context.revert();
		},
		{ once: true },
	);
}