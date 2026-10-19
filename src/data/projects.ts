export interface ProjectFeatureGroup {
	title: string;
	items: string[];
}

export interface ProjectArchitectureLayer {
	title: string;
	description: string;
	technologies: string[];
}

export interface Project {
	slug: string;
	title: string;
	shortDescription: string;
	description: string;
	image: string;
	video?: string;
	videoNote?: string;
	features: ProjectFeatureGroup[];
	architecture: {
		frontend: ProjectArchitectureLayer;
		backend: ProjectArchitectureLayer;
	};
	links: {
		label: string;
		href: string;
	}[];
	contributionNote: string;
}

export const projects: Project[] = [
	{
		slug: 'votus',
		title: 'Votus',
		shortDescription: 'Plataforma de transparência e educação política desenvolvida para o Ceará Científico 2026.',
		description:
			'O Votus aproxima informação política e participação pública, com conteúdos direcionados à juventude e às universidades.',
		image: '/fotos/votus.foto.png',
		video: '/videos/votusexample.mp4',
		videoNote: 'Vídeo fornecido para o projeto; as cenas não foram revistas nesta sessão.',
		features: [
			{
				title: 'Representação e informação',
				items: [
					'Painéis de deputados federais e senadores do Ceará.',
					'Notícias políticas resumidas por inteligência artificial.',
				],
			},
			{
				title: 'Educação e participação',
				items: [
					'Conteúdos sobre cargos e eleições, com quizzes.',
					'Propostas e participação da comunidade.',
				],
			},
			{
				title: 'Ferramentas de apoio',
				items: [
					'Assistente de inteligência artificial.',
					'Gerador de santinhos eleitorais com exportação em PDF.',
					'Painel administrativo autenticado.',
				],
			},
		],
		architecture: {
			frontend: {
				title: 'Frontend',
				description: 'Aplicação independente que consome a API por HTTP.',
				technologies: [
					'Next.js 16',
					'React 19',
					'TypeScript',
					'Tailwind CSS v4',
					'SWR',
					'Lucide React',
					'jsPDF',
					'Groq SDK para o assistente',
				],
			},
			backend: {
				title: 'Backend / API',
				description: 'Projeto Laravel separado, responsável por lógica de negócio, persistência e integração com fontes externas.',
				technologies: [
					'Laravel',
					'API própria',
					'Recolha e resumo de notícias',
					'Explicações e quizzes',
					'Base de dados e fontes externas',
				],
			},
		},
		links: [
			{
				label: 'Repositório do backend',
				href: 'https://github.com/NotCrazyDog-hub/votus-general-api',
			},
			{
				label: 'API de produção',
				href: 'https://votus-core.onrender.com',
			},
		],
		contributionNote:
			'Projeto de equipa. A contribuição individual de Guilherme ainda precisa de ser identificada.',
	},
];