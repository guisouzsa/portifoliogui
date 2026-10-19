import { gsap } from 'gsap';
import { technologyGroups } from '../data/technologies';

const explorer = document.querySelector<HTMLElement>('[data-technology-explorer]');

if (explorer) {
	const options = explorer.querySelectorAll<HTMLButtonElement>('[data-technology-option]');
	const content = explorer.querySelector<HTMLElement>('[data-technology-content]');
	const list = explorer.querySelector<HTMLUListElement>('[data-technology-list]');
	const detailKind = explorer.querySelector<HTMLElement>('[data-technology-kind-output]');
	const title = explorer.querySelector<HTMLElement>('[data-technology-title]');
	const description = explorer.querySelector<HTMLElement>('.technology-detail [data-technology-description]');
	const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
	let activeGroupIndex = 0;
	let switchToken = 0;

	const selectTechnology = (technologyIndex: number) => {
		if (!list || !detailKind || !title || !description) return;

		const buttons = list.querySelectorAll<HTMLButtonElement>('[data-technology-item]');
		const selected = buttons[technologyIndex];
		if (!selected) return;

		buttons.forEach((button) => button.setAttribute('aria-pressed', String(button === selected)));
		detailKind.textContent = selected.dataset.technologyKind ?? '';
		title.textContent = selected.dataset.technologyName ?? '';
		description.textContent = selected.dataset.technologyCopy ?? '';
	};

	const renderGroup = (groupIndex: number) => {
		if (!list) return;

		const group = technologyGroups[groupIndex];
		if (!group) return;

		list.setAttribute('aria-label', `Tecnologias de ${group.label}`);
		list.replaceChildren(
			...group.technologies.map((technology, index) => {
				const row = document.createElement('li');
				const button = document.createElement('button');
				button.type = 'button';
				button.className = 'technology-item';
				button.setAttribute('data-technology-item', '');
				button.setAttribute('aria-pressed', String(index === 0));
				button.dataset.technologyName = technology.name;
				button.dataset.technologyKind = technology.kind;
				button.dataset.technologyCopy = technology.description;

				const number = document.createElement('span');
				number.className = 'technology-item__index';
				number.textContent = String(index + 1).padStart(2, '0');
				const name = document.createElement('span');
				name.className = 'technology-item__name';
				name.textContent = technology.name;
				const kind = document.createElement('span');
				kind.className = 'technology-item__kind';
				kind.textContent = technology.kind;

				button.append(number, name, kind);
				button.addEventListener('click', () => selectTechnology(index));
				row.append(button);
				return row;
			}),
		);
		selectTechnology(0);
	};

	if (content && list && detailKind && title && description) {
		list.querySelectorAll<HTMLButtonElement>('[data-technology-item]').forEach((button, index) => {
			button.addEventListener('click', () => selectTechnology(index));
		});

		options.forEach((option, index) => {
			option.addEventListener('click', () => {
				if (index === activeGroupIndex) return;

				options.forEach((item) => item.setAttribute('aria-pressed', String(item === option)));
				const previousIndex = activeGroupIndex;
				activeGroupIndex = index;
				const token = ++switchToken;

				const enterGroup = () => {
					if (token !== switchToken) return;
					renderGroup(index);
					if (reducedMotion.matches) return;

					gsap.fromTo(
						content,
						{ autoAlpha: 0, x: index > previousIndex ? 16 : -16 },
						{
							autoAlpha: 1,
							x: 0,
							duration: 0.24,
							ease: 'power2.out',
							clearProps: 'opacity,visibility,transform',
						},
					);
				};

				gsap.killTweensOf(content);
				if (reducedMotion.matches) {
					enterGroup();
					return;
				}

				gsap.to(content, {
					autoAlpha: 0,
					x: index > previousIndex ? -12 : 12,
					duration: 0.14,
					ease: 'power1.in',
					onComplete: enterGroup,
				});
			});
		});
	}
}