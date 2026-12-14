// Reproduz vídeos silenciosos só enquanto estão visíveis, para não descarregar o ficheiro antes do tempo.
const videos = document.querySelectorAll<HTMLVideoElement>('[data-inview-video]');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (!reducedMotion.matches && 'IntersectionObserver' in window && videos.length > 0) {
	const userPaused = new WeakSet<HTMLVideoElement>();
	const autoPaused = new WeakSet<HTMLVideoElement>();

	const observer = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				const video = entry.target as HTMLVideoElement;
				if (entry.isIntersecting) {
					if (!userPaused.has(video)) video.play().catch(() => {});
				} else if (!video.paused) {
					autoPaused.add(video);
					video.pause();
				}
			});
		},
		{ threshold: 0.35 },
	);

	videos.forEach((video) => {
		// O evento 'pause' é assíncrono: distingue a pausa automática da pausa feita por quem vê.
		video.addEventListener('pause', () => {
			if (autoPaused.has(video)) autoPaused.delete(video);
			else userPaused.add(video);
		});
		video.addEventListener('play', () => userPaused.delete(video));
		observer.observe(video);
	});
}
