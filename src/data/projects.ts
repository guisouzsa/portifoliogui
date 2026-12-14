export interface ProjectFeatureGroup {
	title: string;
	items: string[];
}

export interface ProjectArchitectureLayer {
	label: string;
	title: string;
	description: string;
	technologies: string[];
}

export interface Project {
	slug: string;
	title: string;
	/** Eyebrow da página do projeto, ex.: "PROJETO DE EQUIPA ／ CEARÁ CIENTÍFICO 2026". */
	label: string;
	/** Contexto curto mostrado no cartão da página inicial. */
	context: string;
	shortDescription: string;
	description: string;
	contextTitle: string;
	image: string;
	imageAlt: string;
	imageCaption: string;
	imageWidth: number;
	imageHeight: number;
	video?: string;
	videoNote?: string;
	featuresEyebrow: string;
	/** Cada entrada é uma linha do título da secção. */
	featuresTitle: string[];
	features: ProjectFeatureGroup[];
	architecture: {
		title: string[];
		/** Uma camada (só frontend) ou duas, ligadas pelo conector. */
		layers: [ProjectArchitectureLayer] | [ProjectArchitectureLayer, ProjectArchitectureLayer];
		connector?: string;
		note: string;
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
		label: 'PROJETO DE EQUIPA ／ CEARÁ CIENTÍFICO 2026',
		context: 'CEARÁ CIENTÍFICO 2026',
		shortDescription: 'Plataforma de transparência e educação política desenvolvida para o Ceará Científico 2026.',
		description:
			'O Votus aproxima informação política e participação pública, com conteúdos direcionados à juventude e às universidades.',
		contextTitle: 'Informação política mais próxima de quem participa.',
		image: '/fotos/votus.foto.png',
		imageAlt: 'Captura do painel de notícias da plataforma Votus',
		imageCaption: 'CAPTURA DO PAINEL DE NOTÍCIAS',
		imageWidth: 1902,
		imageHeight: 941,
		video: '/videos/votusexample.mp4',
		videoNote: 'Vídeo fornecido para o projeto; as cenas não foram revistas nesta sessão.',
		featuresEyebrow: 'PLATAFORMA',
		featuresTitle: ['TRÊS FORMAS', 'DE PARTICIPAR.'],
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
			title: ['DOIS PROJETOS.', 'UMA API.'],
			layers: [
				{
					label: 'APLICAÇÃO WEB',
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
				{
					label: 'API E DADOS',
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
			],
			connector: 'HTTP',
			note: 'Frontend e backend podem ser desenvolvidos e publicados independentemente.',
		},
		links: [
			{
				label: 'Aplicação em produção',
				href: 'https://votusproj.vercel.app',
			},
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
	{
		slug: 'medly',
		title: 'Medly',
		label: 'PROJETO DE EQUIPA ／ APLICATIVO MÓVEL',
		context: 'APLICATIVO MÓVEL',
		shortDescription:
			'Aplicativo para organizar medicamentos, consultas, lembretes e a rotina de saúde, pensado para idosos e tratamentos contínuos.',
		description:
			'O Medly centraliza a rotina de saúde num só lugar: medicamentos, consultas, exames e lembretes, com notificações automáticas e uma interface simples para quem tem doenças crónicas, dificuldades de memória ou está em tratamento contínuo.',
		contextTitle: 'Menos esquecimentos na rotina de saúde.',
		image: '/fotos/medly-app.svg',
		imageAlt: 'Ilustração da tela inicial do Medly, com o resumo do dia e a lista de medicamentos',
		imageCaption: 'ILUSTRAÇÃO DA TELA INICIAL',
		imageWidth: 1902,
		imageHeight: 941,
		featuresEyebrow: 'APLICATIVO',
		featuresTitle: ['UMA ROTINA,', 'NUM SÓ LUGAR.'],
		features: [
			{
				title: 'Cuidados e tratamentos',
				items: [
					'Medicamentos com dosagem, frequência e horários.',
					'Consultas com médico, especialidade e local.',
					'Registo de exames, sintomas e histórico.',
				],
			},
			{
				title: 'Organização do dia',
				items: [
					'Início com resumo do dia e atalhos rápidos.',
					'Calendário com toda a agenda.',
					'Pesquisa com filtros personalizados.',
					'Notificações locais para medicamentos, consultas e lembretes.',
				],
			},
			{
				title: 'Conta e acessibilidade',
				items: [
					'Login e cadastro com foto de perfil.',
					'Interface simples, pensada para idosos.',
					'Agente de inteligência artificial de apoio, em desenvolvimento.',
				],
			},
		],
		architecture: {
			title: ['APP MÓVEL.', 'DADOS NA NUVEM.'],
			layers: [
				{
					label: 'APLICATIVO',
					title: 'App React Native',
					description: 'Aplicativo multiplataforma com rotas baseadas em ficheiros e notificações locais.',
					technologies: ['React Native 0.81', 'Expo 54', 'Expo Router', 'TypeScript', 'Expo Notifications', 'AsyncStorage'],
				},
				{
					label: 'BACKEND COMO SERVIÇO',
					title: 'Supabase',
					description: 'Autenticação, base de dados e armazenamento de ficheiros geridos pelo Supabase.',
					technologies: ['Supabase Auth', 'Supabase Database', 'Supabase Storage'],
				},
			],
			connector: 'SDK',
			note: 'O aplicativo comunica diretamente com o Supabase através do SDK, sem servidor próprio.',
		},
		links: [{ label: 'Repositório no GitHub', href: 'https://github.com/guisouzsa/MEDLY' }],
		contributionNote: 'Projeto de equipa. Guilherme é autor da maior parte dos commits do repositório.',
	},
	{
		slug: 'juris-code',
		title: 'JURIS.CODE',
		label: 'SISTEMA WEB ／ GESTÃO JURÍDICA',
		context: 'SISTEMA WEB',
		shortDescription:
			'Sistema de gestão para advogados: clientes, processos, prazos, tarefas e agenda num único painel, com assistente de IA.',
		description:
			'O JURIS.CODE substitui anotações soltas e planilhas por um painel único, onde clientes, processos, prazos e compromissos ficam organizados e visíveis no dia a dia do escritório.',
		contextTitle: 'A rotina jurídica fora das planilhas.',
		image: '/fotos/juris-code.jpg',
		imageAlt: 'Captura da página inicial do JURIS.CODE',
		imageCaption: 'CAPTURA DA PÁGINA INICIAL',
		imageWidth: 1600,
		imageHeight: 830,
		featuresEyebrow: 'SISTEMA',
		featuresTitle: ['TUDO O QUE', 'O ESCRITÓRIO USA.'],
		features: [
			{
				title: 'Gestão do escritório',
				items: [
					'Cadastro de clientes e processos.',
					'Tarefas com prazos e prioridades.',
					'Dashboard com processos ativos e métricas.',
					'Login, registo, perfil e configurações.',
				],
			},
			{
				title: 'Agenda',
				items: [
					'Compromissos e audiências ligados a clientes ou processos.',
					'Visão semanal e mensal.',
					'Alertas de prazos.',
				],
			},
			{
				title: 'Assistente de IA',
				items: [
					'Assistente que consulta e atua sobre os dados do sistema por tool calling.',
					'Recebe o contexto da página onde a pessoa está.',
				],
			},
		],
		architecture: {
			title: ['UMA APLICAÇÃO.', 'DADOS E IA.'],
			layers: [
				{
					label: 'APLICAÇÃO WEB',
					title: 'Next.js full stack',
					description: 'Interface, autenticação e server actions na mesma aplicação.',
					technologies: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'NextAuth', 'bcryptjs'],
				},
				{
					label: 'DADOS E IA',
					title: 'Supabase + Groq',
					description: 'Base de dados com migrações SQL versionadas e modelo de linguagem servido pela Groq.',
					technologies: ['Supabase', 'Migrações SQL', 'Groq SDK', 'Tool calling'],
				},
			],
			connector: 'SERVIDOR',
			note: 'O assistente corre no servidor, através de server actions.',
		},
		links: [{ label: 'Repositório no GitHub', href: 'https://github.com/guisouzsa/JURIS.CODE' }],
		contributionNote: 'Desenvolvido por Guilherme.',
	},
	{
		slug: 'bm-digital',
		title: 'BM Digital',
		label: 'PROJETO PARA CLIENTE ／ EM PRODUÇÃO',
		context: 'CLIENTE · EM PRODUÇÃO',
		shortDescription: 'Landing page da BM Digital, assessoria de growth e vendas, publicada em bmoreiradigital.com.',
		description:
			'Página única da BM Digital, com todos os CTAs a levar ao WhatsApp. Além da página, o trabalho cobre SEO técnico: dados estruturados, sitemap e conteúdo preparado para motores de busca com IA.',
		contextTitle: 'Do primeiro clique à venda fechada.',
		image: '/fotos/bm-digital.jpg',
		imageAlt: 'Captura da página inicial da BM Digital',
		imageCaption: 'CAPTURA DA PÁGINA INICIAL',
		imageWidth: 1600,
		imageHeight: 830,
		featuresEyebrow: 'SITE',
		featuresTitle: ['FEITO PARA', 'SER ENCONTRADO.'],
		features: [
			{
				title: 'Página',
				items: [
					'Secções de operação, pilares, comercial, como funciona e dúvidas.',
					'Todos os CTAs levam ao WhatsApp.',
					'Textos centralizados num único ficheiro de conteúdo.',
				],
			},
			{
				title: 'SEO',
				items: [
					'Canonical, sitemap e robots.',
					'Dados estruturados em JSON-LD.',
					'llms.txt para motores de busca com IA.',
					'Verificação no Google Search Console.',
				],
			},
			{
				title: 'Medição',
				items: [
					'Google Tag Manager, GA4 e Meta Pixel, carregados só quando configurados.',
					'Pré-visualizações da Vercel publicadas com noindex.',
				],
			},
		],
		architecture: {
			title: ['SEM', 'BIBLIOTECAS EXTRA.'],
			layers: [
				{
					label: 'APLICAÇÃO WEB',
					title: 'Next.js',
					description: 'Sem bibliotecas de UI ou animação: o globo é Canvas 2D e as animações de scroll usam CSS.',
					technologies: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Canvas 2D', 'CSS animation-timeline'],
				},
			],
			note: 'Publicado na Hostinger, no domínio bmoreiradigital.com.',
		},
		links: [{ label: 'Site em produção', href: 'https://bmoreiradigital.com' }],
		contributionNote: 'Projeto para a BM Digital, num repositório da empresa. Guilherme é autor de parte dos commits.',
	},
	{
		slug: 'atlas',
		title: 'Atlas',
		label: 'EXPERIÊNCIA INTERATIVA ／ WEB',
		context: 'EXPERIÊNCIA INTERATIVA',
		shortDescription: 'Site interativo que organiza ferramentas, informação, ideias, tarefas e projetos num mapa do mundo digital.',
		description:
			'O ATLAS propõe uma nova forma de organizar ferramentas, informação, ideias, tarefas e projetos num único sistema digital, dividido em oito módulos navegáveis.',
		contextTitle: 'Um mapa para o excesso digital.',
		image: '/fotos/atlas.jpg',
		imageAlt: 'Captura da página do módulo de inteligência artificial do Atlas',
		imageCaption: 'CAPTURA DO MÓDULO DE IA',
		imageWidth: 1600,
		imageHeight: 830,
		featuresEyebrow: 'EXPERIÊNCIA',
		featuresTitle: ['OITO MÓDULOS.', 'UM SISTEMA.'],
		features: [
			{
				title: 'Narrativa visual',
				items: ['Ecrã de carregamento animado.', 'Secção que passa do caos à ordem.', 'Vista explodida do sistema.'],
			},
			{
				title: 'Módulos',
				items: [
					'IA, Apps, Informação, Ficheiros, Tarefas, Cursos, Ideias e Projetos.',
					'Página interna própria para cada módulo.',
					'Galeria para navegar entre módulos.',
				],
			},
			{
				title: 'Detalhes técnicos',
				items: ['Animações com GSAP.', 'Scroll suave.', 'Sitemap, robots e Open Graph.'],
			},
		],
		architecture: {
			title: ['FRONTEND', 'ORIENTADO A DADOS.'],
			layers: [
				{
					label: 'APLICAÇÃO WEB',
					title: 'Next.js',
					description: 'Páginas dos módulos geradas a partir de dados locais, sem backend.',
					technologies: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'GSAP'],
				},
			],
			note: 'O conteúdo dos módulos vem de ficheiros de dados no próprio projeto.',
		},
		links: [
			{
				label: 'Código no GitHub',
				href: 'https://github.com/guisouzsa/PORTRAITOFALADYONFIRE/tree/feat/atlas/Atlas/atlas',
			},
		],
		contributionNote: 'Desenvolvido por Guilherme.',
	},
	{
		slug: 'fitbox',
		title: 'Fitbox',
		label: 'LANDING PAGE ／ PRODUTO DIGITAL',
		context: 'LANDING PAGE',
		shortDescription: 'Landing page de uma editora digital de receitas práticas e proteicas, com cardápio, livro e planos.',
		description:
			'A Fitbox vende um e-book com mais de 100 receitas. A página leva do manifesto da marca até à compra, mostrando o livro por dentro, um dia de refeições e o cardápio da semana.',
		contextTitle: 'Comida que cabe na rotina.',
		image: '/fotos/fitbox.jpg',
		imageAlt: 'Captura da página inicial da Fitbox',
		imageCaption: 'CAPTURA DA PÁGINA INICIAL',
		imageWidth: 1600,
		imageHeight: 830,
		featuresEyebrow: 'PÁGINA',
		featuresTitle: ['DO APETITE', 'À COMPRA.'],
		features: [
			{
				title: 'Produto',
				items: ['Capa e interior do livro.', 'Categorias e coleção de receitas.', 'Secção dedicada à air fryer.'],
			},
			{
				title: 'Rotina',
				items: ['Um dia inteiro em receitas.', 'Cardápio semanal.', 'Lista de compras.'],
			},
			{
				title: 'Conversão',
				items: ['Como funciona.', 'Planos e preços.', 'Perguntas frequentes e chamada final.'],
			},
		],
		architecture: {
			title: ['UMA PÁGINA.', 'UMA FONTE DE CONTEÚDO.'],
			layers: [
				{
					label: 'APLICAÇÃO WEB',
					title: 'Next.js',
					description: 'Página única com animações de entrada e textos comerciais centralizados.',
					technologies: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Framer Motion'],
				},
			],
			note: 'Preços, números e textos vêm de um único ficheiro de configuração, sem nada fixo nos componentes.',
		},
		links: [{ label: 'Repositório no GitHub', href: 'https://github.com/guisouzsa/fitbox' }],
		contributionNote: 'Desenvolvido por Guilherme.',
	},
	{
		slug: 'faz-minha-musica',
		title: 'Faz Minha Música',
		label: 'LANDING PAGE ／ SERVIÇO',
		context: 'LANDING PAGE',
		shortDescription: 'Landing page de um serviço de músicas personalizadas para presentear, do pedido à entrega.',
		description:
			'A página apresenta um serviço que compõe e produz uma canção exclusiva a partir da história de quem a encomenda, com entrega por e-mail e direitos totais sobre a música.',
		contextTitle: 'Uma história contada em música.',
		image: '/fotos/faz-minha-musica.jpg',
		imageAlt: 'Captura da página inicial da Faz Minha Música',
		imageCaption: 'CAPTURA DA PÁGINA INICIAL',
		imageWidth: 1600,
		imageHeight: 830,
		featuresEyebrow: 'PÁGINA',
		featuresTitle: ['DO SENTIMENTO', 'À CANÇÃO.'],
		features: [
			{
				title: 'Proposta',
				items: ['Abertura com visualização de ondas sonoras.', 'Porque uma música importa.', 'Como funciona o pedido.'],
			},
			{
				title: 'Confiança',
				items: ['Depoimentos e galeria de fotos.', 'Músicas entregues, tempo de entrega e satisfação.', 'Pagamento por Pix e cartão.'],
			},
			{
				title: 'Oferta',
				items: ['O que está incluído: MP3, letra, capa e direitos.', 'Preço.', 'Perguntas frequentes sobre estilos musicais.'],
			},
		],
		architecture: {
			title: ['UMA PÁGINA.', 'DEPENDÊNCIAS MÍNIMAS.'],
			layers: [
				{
					label: 'APLICAÇÃO WEB',
					title: 'Next.js',
					description: 'Landing page sem bibliotecas além de React e Tailwind.',
					technologies: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4'],
				},
			],
			note: 'Todas as secções vivem numa única página do App Router.',
		},
		links: [{ label: 'Repositório no GitHub', href: 'https://github.com/guisouzsa/MusicGenerate' }],
		contributionNote: 'Desenvolvido por Guilherme.',
	},
	{
		slug: 'sjg',
		title: 'SJG',
		label: 'SISTEMA WEB ／ GESTÃO JURÍDICA',
		context: 'SISTEMA WEB',
		shortDescription:
			'Sistema jurídico para organizar clientes, processos, audiências, tarefas e contratos em módulos independentes.',
		description:
			'O SJG organiza-se por módulos que não dependem uns dos outros: clientes, processos, audiências, tarefas, contratos, agenda, relatórios e configurações. Cada módulo tem o seu próprio cadastro, edição e exclusão, com validações claras para o dia a dia do escritório.',
		contextTitle: 'Cada módulo jurídico no seu lugar.',
		image: '/fotos/sjg.png',
		imageAlt: 'Captura do painel de processos do SJG, com lista de processos jurídicos',
		imageCaption: 'CAPTURA DO PAINEL DE PROCESSOS',
		imageWidth: 1902,
		imageHeight: 941,
		featuresEyebrow: 'SISTEMA',
		featuresTitle: ['MÓDULOS', 'SEM DEPENDÊNCIAS.'],
		features: [
			{
				title: 'Gestão jurídica',
				items: [
					'Clientes, pessoas físicas ou jurídicas.',
					'Processos com tipo, status e descrição.',
					'Audiências com tipo, data, local e descrição.',
					'Contratos de honorários, prestação de serviços e confidencialidade.',
				],
			},
			{
				title: 'Organização do dia',
				items: [
					'Tarefas com prazo e status.',
					'Agenda de compromissos, reuniões e audiências.',
					'Relatórios consolidados das atividades jurídicas.',
				],
			},
			{
				title: 'Dados e configuração',
				items: [
					'Validação de dados em todos os módulos.',
					'Configurações gerais do escritório.',
					'Base de dados em MySQL ou Supabase (PostgreSQL).',
				],
			},
		],
		architecture: {
			title: ['UMA APLICAÇÃO.', 'DOIS BANCOS POSSÍVEIS.'],
			layers: [
				{
					label: 'APLICAÇÃO WEB',
					title: 'Laravel full stack',
					description: 'Interface em Blade e lógica de negócio na mesma aplicação, organizada em módulos independentes.',
					technologies: ['Laravel', 'Blade', 'Tailwind CSS', 'MySQL', 'Supabase (PostgreSQL)'],
				},
			],
			note: 'A aplicação liga-se a MySQL ou a Supabase, conforme a configuração do ambiente.',
		},
		links: [{ label: 'Repositório no GitHub', href: 'https://github.com/guisouzsa/SJG' }],
		contributionNote: 'Desenvolvido por Guilherme.',
	},
	{
		slug: 'trackscore',
		title: 'Track Score',
		label: 'PLATAFORMA SOCIAL ／ MÚSICA',
		context: 'PLATAFORMA SOCIAL',
		shortDescription:
			'Plataforma social de descoberta e registo musical, com avaliações, biblioteca pessoal, listas e comunidade.',
		description:
			'O Track Score junta catálogo, histórico pessoal e comunidade num só sistema: pesquisa de artistas, álbuns e faixas vindos de várias fontes externas, avaliações de 0 a 5, biblioteca e favoritos, listas partilháveis e um feed de atividade entre quem se segue.',
		contextTitle: 'Sua música, seu histórico, sua perspetiva.',
		image: '/fotos/trackscore.png',
		imageAlt: 'Captura da página inicial do Track Score, com álbuns em destaque e as chamadas para criar conta',
		imageCaption: 'CAPTURA DA PÁGINA INICIAL',
		imageWidth: 1902,
		imageHeight: 941,
		featuresEyebrow: 'PLATAFORMA',
		featuresTitle: ['CATÁLOGO,', 'HISTÓRICO E LISTAS.'],
		features: [
			{
				title: 'Catálogo e descoberta',
				items: [
					'Busca unificada de artistas, álbuns e faixas (Deezer, iTunes, MusicBrainz, Wikipedia).',
					'Cache, limite de pedidos e circuit breaker por fornecedor.',
					'Ligação opcional com o Spotify por OAuth com PKCE.',
				],
			},
			{
				title: 'Avaliações e biblioteca',
				items: [
					'Avaliação de álbuns e faixas de 0 a 5, com passos de 0,5.',
					'Biblioteca pessoal, favoritos e histórico de pesquisa.',
					'Estatísticas e retrospetiva anual.',
				],
			},
			{
				title: 'Comunidade',
				items: [
					'Perfis públicos com avatar, capa e conexões.',
					'Listas musicais com itens ordenáveis, públicas ou privadas.',
					'Seguir pessoas, feed de atividade, comentários e notificações.',
				],
			},
		],
		architecture: {
			title: ['UM MONÓLITO.', 'CINCO FONTES EXTERNAS.'],
			layers: [
				{
					label: 'APLICAÇÃO WEB',
					title: 'Laravel + Blade',
					description: 'Interface, regras de negócio e persistência na mesma aplicação, com assets compilados pelo Vite.',
					technologies: ['Laravel 12', 'PHP 8.2', 'Blade', 'Vite', 'Tailwind CSS', 'PostgreSQL / Supabase'],
				},
				{
					label: 'CATÁLOGO MUSICAL',
					title: 'Fornecedores externos',
					description: 'Camada de fornecedores com cache, limite de pedidos e circuit breaker, com reserva entre fontes.',
					technologies: ['Deezer', 'iTunes', 'MusicBrainz', 'Wikipedia', 'Spotify Web API'],
				},
			],
			connector: 'HTTP',
			note: 'Deezer é a fonte principal; iTunes, MusicBrainz e Wikipedia servem de reserva, e o Spotify é uma ligação opcional por conta.',
		},
		links: [{ label: 'Repositório no GitHub', href: 'https://github.com/guisouzsa/trackscore' }],
		contributionNote: 'Desenvolvido por Guilherme.',
	},
	{
		slug: 'estacao-commit',
		title: 'Estação Commit',
		label: 'JOGO MULTIJOGADOR ／ APRENDIZAGEM DE GIT',
		context: 'JOGO MULTIJOGADOR',
		shortDescription:
			'Jogo de tabuleiro multijogador para aprender o fluxo de trabalho com Git, do login à Pull Request, contra amigos ou bots.',
		description:
			'O Estação Commit transforma um jogo de tabuleiro físico num jogo multijogador no browser: cada jogador percorre 18 etapas que seguem o fluxo real do Git, dos primeiros comandos até à Pull Request, com bots que jogam pelas mesmas regras e um motor de partidas que corre inteiramente no servidor.',
		contextTitle: 'Toda missão começa com uma branch.',
		image: '/fotos/estacao-commit.png',
		imageAlt: 'Captura da página inicial do Estação Commit, com o mascote e as cartas de Git espalhadas',
		imageCaption: 'CAPTURA DA PÁGINA INICIAL',
		imageWidth: 1902,
		imageHeight: 941,
		featuresEyebrow: 'JOGO',
		featuresTitle: ['O GIT', 'VIRA TABULEIRO.'],
		features: [
			{
				title: 'Como se joga',
				items: [
					'Quatro jogadores, humanos ou bots, num percurso de 18 etapas.',
					'Treino, desenvolvimento em quatro ciclos e entrega até à Pull Request.',
					'Tutorial guiado e dica de cartas que já não servem ao percurso.',
				],
			},
			{
				title: 'Multijogador',
				items: [
					'Salas por convite, com entrada automática pelo link.',
					'Jogadas validadas no servidor, com controlo de versão e sem duplicação.',
					'Bots assumem o lugar de quem sai, com a mesma mão e o mesmo percurso.',
				],
			},
			{
				title: 'Contas e progressão',
				items: [
					'Login por e-mail ou Google, com conta temporária de convidado.',
					'Onze conquistas e ranking geral, semanal e mensal.',
					'Fundos de perfil desbloqueados por vitórias, até ao nível Lendário.',
				],
			},
		],
		architecture: {
			title: ['O ESTADO', 'VIVE NO LARAVEL.'],
			layers: [
				{
					label: 'APLICAÇÃO WEB',
					title: 'Laravel + Inertia + React',
					description: 'Motor de partidas, bots, salas, contas e e-mails no Laravel; interface em React através do Inertia.',
					technologies: ['Laravel 12', 'Inertia.js 2', 'React 18', 'TypeScript', 'Tailwind CSS', 'Sanctum', 'Socialite (Google)'],
				},
				{
					label: 'TEMPO REAL',
					title: 'Reverb ou Cloudflare Workers',
					description: 'O tempo real só avisa que algo mudou; o estado do jogo é sempre decidido pelo Laravel.',
					technologies: ['Laravel Reverb', 'Cloudflare Workers', 'Durable Objects', 'PostgreSQL (Neon)', 'Brevo / Resend'],
				},
			],
			connector: 'WEBSOCKET',
			note: 'O motor de bots existe em dois mecanismos paralelos, em PHP e em TypeScript, com paridade verificada por testes partilhados.',
		},
		links: [{ label: 'Repositório no GitHub', href: 'https://github.com/guisouzsa/estacao-commit-game' }],
		contributionNote:
			'Jogo de tabuleiro físico idealizado por Larissa Félix, autora das regras, das cartas e do design original. Guilherme fez a passagem para a web: motor de partidas e bots, salas e convites, contas, perfis, tempo real, Docker, deploy e documentação. Mantém o repositório.',
	},
	{
		slug: 'agendinhadentaria',
		title: 'Agenda Odontológica',
		label: 'SISTEMA WEB ／ GESTÃO ODONTOLÓGICA',
		context: 'SISTEMA WEB',
		shortDescription: 'Sistema simples para consultórios odontológicos organizarem os seus atendimentos e pacientes.',
		description:
			'O Agenda Odontológica (projeto AgendinhaDentaria) cobre o essencial de um consultório: cadastro de pacientes com data, hora, procedimento e status do atendimento, com visualização, atualização e exclusão num só lugar.',
		contextTitle: 'Organização sem complicação para o consultório.',
		image: '/fotos/agendinhadentaria.png',
		imageAlt: 'Captura da lista de pacientes do Agenda Odontológica',
		imageCaption: 'CAPTURA DA LISTA DE PACIENTES',
		imageWidth: 1902,
		imageHeight: 941,
		featuresEyebrow: 'SISTEMA',
		featuresTitle: ['A AGENDA', 'DO CONSULTÓRIO.'],
		features: [
			{
				title: 'Pacientes',
				items: [
					'Cadastro com nome, data, hora, procedimento e status.',
					'Edição e exclusão de registos.',
				],
			},
			{
				title: 'Organização do consultório',
				items: [
					'Visualização de todos os atendimentos agendados.',
					'Status do atendimento sempre visível.',
					'Dados centralizados em MySQL.',
				],
			},
			{
				title: 'Base técnica',
				items: [
					'Laravel com Laravel Breeze para autenticação.',
					'Interface simples em HTML e CSS.',
				],
			},
		],
		architecture: {
			title: ['UMA APLICAÇÃO.', 'SEM COMPLICAÇÃO.'],
			layers: [
				{
					label: 'APLICAÇÃO WEB',
					title: 'Laravel full stack',
					description: 'Operações de cadastro, edição e exclusão de pacientes, com autenticação pronta via Laravel Breeze.',
					technologies: ['Laravel', 'Laravel Breeze', 'HTML', 'CSS', 'MySQL'],
				},
			],
			note: 'Pensado para consultórios que precisam de organização sem lidar com sistemas complexos.',
		},
		links: [{ label: 'Repositório no GitHub', href: 'https://github.com/guisouzsa/agendinhadentaria' }],
		contributionNote: 'Desenvolvido por Guilherme.',
	},
];
