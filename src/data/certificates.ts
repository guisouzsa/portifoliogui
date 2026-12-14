export interface Certificate {
	title: string;
	issuer: string;
	date: string;
	file: string;
	format?: 'PDF';
	/** Imagem mostrada no card quando o ficheiro original é um PDF. */
	preview?: string;
	verification?: string;
}

export const certificates: Certificate[] = [
	{
		title: 'AWS Academy Graduate - Cloud Foundations - Training Badge',
		issuer: 'AWS Academy',
		date: 'Data não indicada no documento',
		file: '/AWS_Academy_Graduate___Cloud_Foundations___Training_Badge_Badge20260719-8-x9gkez.pdf',
		format: 'PDF',
		preview: '/aws-cloud-foundations.jpg',
		verification: 'https://www.credly.com/go/i6Jl169Y',
	},
	{
		title: 'Assets, Threats, and Vulnerabilities',
		issuer: 'Google / Coursera',
		date: '15 jun. 2026',
		file: '/assetsthreatandvulnerabilities.jpeg',
		verification: 'https://coursera.org/verify/AHB018RKPMN2',
	},
	{
		title: 'Connect and Protect: Networks and Network Security',
		issuer: 'Google / Coursera',
		date: '3 jun. 2026',
		file: '/connectandprotec_networksandnetworksecurity.jpeg',
		verification: 'https://coursera.org/verify/OKG239JEBICM',
	},
	{
		title: 'Foundations of Cybersecurity',
		issuer: 'Google / Coursera',
		date: '3 jun. 2026',
		file: '/foundationsofcybersecuruty.jpeg',
		verification: 'https://coursera.org/verify/324M8WEHWJGC',
	},
	{
		title: 'Play It Safe: Manage Security Risks',
		issuer: 'Google / Coursera',
		date: '3 jun. 2026',
		file: '/playitsafe_manage%20securityrisks.jpeg',
		verification: 'https://coursera.org/verify/M5DOOB5SHAJ8',
	},
	{
		title: 'Tools of the Trade: Linux and SQL',
		issuer: 'Google / Coursera',
		date: '3 jun. 2026',
		file: '/Tolsofthetradelinuxandsql.jpeg',
		verification: 'https://coursera.org/verify/Z00CV55WPSBK',
	},
];