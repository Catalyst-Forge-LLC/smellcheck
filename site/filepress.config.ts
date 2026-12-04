import { defineFilepressConfig } from 'getfilepress';

const github = 'https://github.com/Catalyst-Forge-LLC/smellcheck';
const npm = 'https://www.npmjs.com/package/smellcheck';

export default defineFilepressConfig({
	title: 'Smell Check',
	description: "Give your agent an email, page, or draft. Smell Check rewrites inflated phrasing and unsupported claims while preserving the facts, feeling, and ask. You get revised text you can use.",
	tagline: 'Have you smell-checked that?',
	lede: "Writing skill for your AI agent",
	url: 'https://smellcheck.dev',
	author: 'Catalyst Forge LLC',
	logo: '/logo.png',
	ogImage: '/logo.png',
	homePage: 'home',
	nav: [
		{ label: 'Home', href: '/' },
		{ label: 'Get started', href: '/docs/install' },
		{ label: 'Docs', href: '/docs/' },
		{ label: 'Posts', href: '/posts' },
		{ label: 'About', href: '/about' },
		{ label: 'GitHub', href: github, icon: 'github' }
	],
	footerLinks: [
		{ label: 'See the rest of the Catalyst Forge shelf.', href: 'https://catalystforge.com/tools/' },
		{ label: 'RSS', href: '/rss.xml' },
		{ label: 'Get started', href: '/docs/install' },
		{ label: 'Posts', href: '/posts' },
		{ label: 'npm', href: npm },
		{ label: 'GitHub', href: github, icon: 'github' },
		{ label: 'AppFacts', href: 'https://appfacts.dev/v#af1.eNp1UUtrAjEQ_ivLd45Kr7kKhRbby3orpYzJmE3NiyS7ZRH_e4krRQ-9TSbfa2bOmCCfBAJ5hkTv2bluO7A6QaDOqTWdPWTKMwRKpToWSJCqdmIIOKs4lIZ6e9kvCHWCPMNRMCOZ9rOfE_cq21RF90oTLTUE8hiqvfq-R83r73IVmJ0NBhLbvofAEEu9vV0c9dFRbr6J1IkMf3kKZDhDIoXkcRHQnArkxxkBEj-ZgnGcG-NBotOcXJw9h4qLWMCG69E6TplLuRF0VGPDULUxdIvZwvkUKJP6M3oI1-LccncUdMfacKeiT-N1lMY9jNbptqf_Bxmi57RscKg1FbnZlHYe1a6z1jw1J06x2BrzfIcytg7jYa2i32ypkptLXT3HbHi1223vNHD5BdsPrdY' },
		{ label: 'SkillFacts', href: 'https://skillfacts.dev/v#sf1.eJydVMGK2zAQ_RXhs-2kYSnL9lRCC6HZU3srxcjS2B4iS0YaxYSQf-9Im6SB7sHsydbo6c3ozRudi3BAY5pOKgrNEXxAZ4uXYl1_qtdFWVg5Ai9_jmCM2A6gDhzUcATjJvC8s5UkzSmQ-O58D7z5yPFUP3MkkKQYOMA58JgwBhXYkIhfd794fUCreaGiD85XuSKOTtFPLqO-aSTnURrho4EgOufFFFuDYZCtATF5xn0RYfLyVIoOLW-g7UshI5_kj9U3fDXJEMTs_KEzbn6j-rqrOIiBQIvZI_FRTj-4ESbZp_wD0RReVquQZFBJhZo1YIwHrjDVdnpA9UhDbGvlxtVNnSqrU-332weOdEXvjmClVZzlXAQXvYIPMr1d772eXMoCbSAfWX5nQ-NBqiHnG5iA8dbZ1BULlHThAI6TQdAc65D1ZioYOcwHdZUEypzknElkHXjgC3ADf_8pizZabUA30hNmU3H4XEyShmSjH7v9vh71v5Y7SiVfyjskN3ilnIcluNzfRYRG4hiWIO_uWQKGEORpEa1hDy4kdZFyi5bRRrsMqfCIapGmSmoYF2J7sPTu_dkK0HvWJxmNwMAIlKfkajYNgedMZkcm57ChmAu8pOSkc6H5h9Gb9eZztX6uNukxugJc8vjAelYy0sBO0cmOir9IOd2dqJkxF3uf3_SyZFde57eNaKhpT_8NjajE7dA8z7W6bnZpL89jcbn8BXsWzGY' }
	],
	topics: [],
	paths: [{ url: '/docs', dir: 'docs/dist' }]
});
