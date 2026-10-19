export interface Technology {
	name: string;
	kind: string;
	description: string;
}

export interface TechnologyGroup {
	id: 'frontend' | 'backend' | 'data';
	label: string;
	technologies: Technology[];
}

export const technologyGroups: TechnologyGroup[] = [
	{
		id: 'frontend',
		label: 'FRONTEND',
		technologies: [
			{ name: 'React', kind: 'Biblioteca de UI', description: 'Biblioteca JavaScript para construir interfaces a partir de componentes.' },
			{ name: 'Next.js', kind: 'Framework web', description: 'Framework baseado em React para desenvolver aplicações web.' },
			{ name: 'Tailwind CSS', kind: 'Framework CSS', description: 'Framework de classes utilitárias para compor estilos diretamente na interface.' },
			{ name: 'Bootstrap', kind: 'Framework CSS', description: 'Framework CSS com componentes e sistema de grelha para interfaces responsivas.' },
			{ name: 'CSS', kind: 'Linguagem de estilos', description: 'Linguagem que define a apresentação visual de documentos web.' },
			{ name: 'HTML', kind: 'Linguagem de marcação', description: 'Linguagem de marcação que estrutura o conteúdo de páginas web.' },
		],
	},
	{
		id: 'backend',
		label: 'BACKEND + LINGUAGENS',
		technologies: [
			{ name: 'Laravel', kind: 'Framework PHP', description: 'Framework PHP para construir aplicações e serviços web.' },
			{ name: 'Django', kind: 'Framework Python', description: 'Framework web de Python com ferramentas para desenvolver aplicações server-side.' },
			{ name: 'JavaScript', kind: 'Linguagem', description: 'Linguagem de programação usada no navegador e também em ambientes de servidor.' },
			{ name: 'TypeScript', kind: 'Linguagem', description: 'Superset de JavaScript que acrescenta tipagem estática ao desenvolvimento.' },
		],
	},
	{
		id: 'data',
		label: 'DADOS + FERRAMENTAS',
		technologies: [
			{ name: 'MySQL', kind: 'Base de dados', description: 'Sistema relacional para armazenar e consultar dados usando SQL.' },
			{ name: 'phpMyAdmin', kind: 'Ferramenta', description: 'Interface web para administrar bases de dados MySQL e MariaDB.' },
			{ name: 'Supabase', kind: 'Plataforma', description: 'Plataforma que oferece serviços como base de dados e autenticação.' },
		],
	},
];