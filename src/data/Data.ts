interface User {
	name: string;
	nameWithoutSuffix: string;
	role: string;
	intro: string[];
	work: Work[];
	education: Education[];
	skills: Skill[];
	projects: Project[];
	contact_links: ContactLink[];
}

interface WorkRole {
	role: string;
	timespan: string;
	description: string;
	tags: string[];
}

interface Work {
	name: string;
	href?: string;
	logo?: string;
	summary: string;
	roles: WorkRole[];
}

interface Education {
	name: string;
	href: string;
	school: string;
	timespan: string;
}

interface Skill {
	name: string;
	icon: string;
	site: string;
}

interface Project {
	role: string;
	timespan: string;
	href: string;
	images?: string[];
	external_links: ExternalLink[];
	tags: string[];
	description: string;
}

interface ExternalLink {
	label: string;
	url: string;
}

interface ContactLink {
	title: string;
	text: string;
	href: string;
	ctaText: string;
	icon: string;
}

const baseIconsURL = 'https://cdn.simpleicons.org';

export const user: User = {
	name: 'AunAli K.',
	nameWithoutSuffix: 'AunAli',
	role: 'Technologist with a passion for building.',
	intro: [
		"Hello! My name is <strong>AunAli K</strong>, known as <em>Cossale</em> around the internet. I'm a 23-year-old developer from India with a passion for AI/ML, product development, and open source.",
		"Currently, I lead AI delivery at a US education company and the AI/ML team at an AI company. I spend my free time on <a class='font-medium text-latte-blue dark:text-ctp-mauve hover:underline underline-offset-4' href='https://reseam.app'>Reseam</a>, which I started in 2026, and other <a class='font-medium text-latte-blue dark:text-ctp-mauve hover:underline underline-offset-4' href='/projects'>open source projects</a>. You might also know me from <a class='font-medium text-latte-blue dark:text-ctp-mauve hover:underline underline-offset-4' href='https://revanced.app'>ReVanced</a>, where I was a core developer until 2025.",
		"Beyond AI, I enjoy reverse engineering, web scraping, scripting, and gaming."
	],
	work: [
		{
			name: 'US education company',
			summary:
				"At <strong>a US education company</strong>, I lead AI delivery, turning business requests into shipped agents, workflows, and integrations.",
			roles: [
				{
					role: 'AI Delivery Lead',
					timespan: 'June 2026 - Present',
					description: `
            • <strong>Lead AI delivery</strong> for a US education company: turn business requests into shipped agents, workflows, and integrations. <br><br>
            • <strong>Build and ship AI agents and workflow automations</strong> across the business: call-center lead routing, parent communications, and back-office automation. <br><br>
            • <strong>Migrate legacy no-code automations (Make, n8n) to a typed TypeScript codebase</strong> on Azure, tested against vendor API mocks and deployed with CI/CD. <br><br>
            • <strong>Lead the delivery team:</strong> review output, set engineering standards, write specs and business cases, and own production deployments.
            `,
					tags: ['TypeScript', 'Bun', 'Azure', 'Copilot Studio', 'Make', 'n8n']
				}
			]
		},
		{
			name: 'AI company',
			summary:
				"At <strong>an AI company</strong>, I lead the AI/ML team and architect the multi-tenant agents platform behind its customer-facing AI products.",
			roles: [
				{
					role: 'AI/ML Tech Lead',
					timespan: 'July 2025 - Present',
					description: `
            • <strong>Architect and ship the company's multi-tenant AI agents platform</strong> that powers all of its customer-facing AI products. <br><br>
            • <strong>Lead the AI Customer Support product for call centers:</strong> a web operator console with real-time voice, supervisor whisper/barge, SOP-driven agent responses, sentiment, and CSAT. <br><br>
            • <strong>Build and own the Telemarketing & Sales platform:</strong> a web app paired with an outbound voice agent over SIP, with real-time safety classifiers, PII redaction, call recording, and CRM sync. <br><br>
            • <strong>Ship a unified content-moderation API</strong> for image and text against a 13-category harm taxonomy, with multi-tenant isolation, usage-based billing, and audit logging. <br><br>
            • <strong>Build the company's RAG stack</strong> with hybrid retrieval and reranking, and a full ingestion pipeline covering files and crawled websites. <br><br>
            • <strong>Deliver end-to-end customer-support POCs</strong> for external clients, including embeddable chat widget, guardrails, and per-token billing. <br><br>
            • <strong>Lead the AI/ML team:</strong> own roadmap, technical direction, hiring input, and production deployments.
            `,
					tags: ['Python', 'FastAPI', 'SvelteKit', 'LiveKit', 'Milvus', 'HF Transformers']
				},
				{
					role: 'AI/ML Engineer',
					timespan: 'June 2024 - July 2025',
					description: `
            • <strong>Fine-tune Large Language Models (LLMs):</strong> Specialized in fine-tuning LLMs for specialized tasks including role-play scenarios and question-answering systems. This work improves model performance for specific use cases. <br><br>
            • <strong>Fine-tune Diffusion Models:</strong> Work on fine-tuning diffusion models, particularly Stable Diffusion, for custom image generation tasks. This involves creating and curating datasets tailored to project requirements. <br><br>
            • <strong>Implement Reinforcement Learning (RL) techniques:</strong> Applied techniques such as Direct Preference Optimization (DPO), KTO, ORPO to better align models with user preferences, resulting in improved output quality and user satisfaction. <br><br>
            • <strong>Develop and deploy a moderation API:</strong> Utilized vision models to detect harmful content, addressing important safety concerns in AI applications. <br><br>
            • <strong>Create automation scripts:</strong> Developed and maintained automation scripts for LLM hosting, benchmarking, and synthetic data generation. These efforts streamline development processes and improve team efficiency. <br><br>
            • <strong>Built and deployed a TTS system:</strong> Voice cloning for dialog applications. <br><br>
            • <strong>Ongoing learning:</strong> Engaged in ongoing learning and application of emerging AI techniques, staying current with advancements in the field.
            `,
					tags: ['Python', 'PyTorch', 'HF Transformers/Diffusers/Datasets', 'Axolotl', 'Unsloth', 'TRL']
				}
			]
		},
		{
			name: 'Reseam',
			href: 'https://reseam.app',
			logo: 'https://reseam.app/logo.svg',
			summary:
				"I started and lead <strong>Reseam</strong>, an open-source project that applies community-built patches to Android apps on your own device.",
			roles: [
				{
					role: 'Founder & Lead Developer',
					timespan: 'March 2026 - Present',
					description: `
            • <strong>Build the patch engine in Rust:</strong> it parses, edits, and signs Android apps, including DEX and Hermes bytecode, split APKs, and resources. <br><br>
            • <strong>Design the Kotlin patch SDK:</strong> the same patches run on desktop, on Android, and in the browser. <br><br>
            • <strong>Build Reseam Manager</strong>, the app people patch with, from one Compose Multiplatform codebase for Android, Linux, and Windows. <br><br>
            • <strong>Maintain the official patch bundle:</strong> almost 700 patches for 20 apps, released through signed CI builds. <br><br>
            • <strong>Run everything around it:</strong> the SvelteKit website with an in-browser patcher, the API behind patch requests and votes, and the docs for patch authors.
            `,
					tags: ['Rust', 'Kotlin', 'Compose Multiplatform', 'SvelteKit', 'Elysia']
				}
			]
		},
		{
			name: 'ReVanced',
			href: 'https://revanced.app',
			logo: 'https://avatars.githubusercontent.com/u/101597779?s=200&v=4',
			summary:
				"At <strong>ReVanced</strong>, I was a core developer and led ReVanced Manager, an Android app with over one million users.",
			roles: [
				{
					role: 'Core Software Developer',
					timespan: 'May 2022 - 2025',
					description: `• Worked with a globally distributed team of 15 developers to build ReVanced, an open-source Android modification framework empowering users to customize apps to suit their needs. <br > <br >
                    • I helped spearhead overall architecture, design, and roadmapping - devising an  adaptable core to enable endless customizations for apps built on Dalvik like YouTube. I also directly contributed extensive code across the codebase. <br > <br >
                    • I led development of the ReVanced Manager app installed by over 1 million users. The app streamlined installations and made core functionality easily accessible. <br > <br >
                    • Initially adopted by a few hundred users, ReVanced gathered incredible traction on platforms like Reddit, Discord and Telegram from folks who really liked what we built. <br > <br >
                    • As installs grew exponentially past one million, I took on expanded duties - overseeing roadmap priorities, debugging complex issues, liaising with user communities, and ensuring stability through rigorous testing. <br > <br >
                    • The project gave me hands-on experience on how coordinated remote teams can build delightful products loved by users globally. Debugging performance problems taught me how to approach issues methodically. Ultimately, the ability to solve real user problems at scale was extremely fulfilling.`,
					tags: ['Flutter', 'Dart', 'Kotlin', 'JADX']
				}
			]
		},
		{
			name: 'Kepler Systems',
			href: '/projects',
			logo: 'https://avatars.githubusercontent.com/keplersystems',
			summary:
				"<strong>Kepler Systems</strong> is my open AI research initiative: Urdu poetry models, open datasets, and the Bayaz literary archive.",
			roles: []
		}
	],
	education: [
		{
			name: 'Master of Computer Applications',
			href: 'https://auna.li',
			school: 'College',
			timespan: 'July 2024 - April 2026'
		},
		{
			name: 'Bachelor of Computer Applications',
			href: 'https://auna.li',
			school: 'Academy',
			timespan: 'September 2021 - March 2024'
		}
	],
	skills: [
		{
			name: 'Python',
			icon: `${baseIconsURL}/python`,
			site: 'https://python.org'
		},
		{
			name: 'PyTorch',
			icon: `${baseIconsURL}/pytorch`,
			site: 'https://pytorch.org'
		},
		{
			name: 'Jupyter',
			icon: `${baseIconsURL}/jupyter`,
			site: 'https://jupyter.org'
		},
		{
			name: 'Unsloth',
			icon: `https://cdn-avatars.huggingface.co/v1/production/uploads/62ecdc18b72a69615d6bd857/E4lkPz1TZNLzIFr_dR273.png`,
			site: 'https://unsloth.ai'
		},
		{
			name: 'Huggingface',
			icon: `${baseIconsURL}/huggingface`,
			site: 'https://huggingface.co'
		},
		{
			name: 'Svelte',
			icon: `${baseIconsURL}/svelte`,
			site: 'https://svelte.dev'
		},
		{
			name: 'FastAPI',
			icon: `${baseIconsURL}/fastapi`,
			site: 'https://fastapi.tiangolo.com'
		},
		{
			name: 'LiveKit',
			icon: `${baseIconsURL}/livekit`,
			site: 'https://livekit.io'
		},
		{
			name: 'Milvus',
			icon: `${baseIconsURL}/milvus`,
			site: 'https://milvus.io'
		}
	],
	projects: [
		{
			role: 'Reseam',
			href: 'https://reseam.app',
			timespan: 'March 2026 - Present',
			images: ['/projects/reseam.webp', '/projects/reseam-2.webp'],
			external_links: [
				{
					url: 'https://reseam.app',
					label: 'Website'
				},
				{
					url: 'https://github.com/Reseam',
					label: 'GitHub'
				}
			],
			tags: ['Rust', 'Kotlin', 'Compose Multiplatform', 'SvelteKit', 'C++'],
			description:
				'Reseam lets you customize the Android apps you already use. Pick an app, turn on the patches you want, and install the result. It works on your phone or your computer, and you can also use it from the browser.'
		},
		{
			role: 'Korus',
			href: 'https://github.com/Aunali321/korus',
			timespan: 'December 2025 - Present',
			images: ['/projects/korus.webp'],
			external_links: [
				{
					url: 'https://github.com/Aunali321/korus',
					label: 'GitHub'
				}
			],
			tags: ['Go', 'SvelteKit', 'SQLite'],
			description:
				'Korus is a self-hosted alternative to Spotify. It streams your own music collection to any browser, with lyrics, playlists and an AI assistant that can pick what to play next.'
		},
		{
			role: 'Music Metadata API',
			href: 'https://github.com/Aunali321/music-metadata-api',
			timespan: 'December 2025 - March 2026',
			images: ['/projects/metadata-api.webp'],
			external_links: [
				{
					url: 'https://github.com/Aunali321/music-metadata-api',
					label: 'GitHub'
				}
			],
			tags: ['Go', 'SQLite'],
			description:
				'An open source API for looking up songs, albums and artists. It covers 256 million tracks, so you can use it to fill in missing details in your music library.'
		},
		{
			role: 'Bayaz',
			href: 'https://github.com/keplersystems/bayaz',
			timespan: 'August 2026 - Present',
			images: ['/projects/bayaz.webp', '/projects/bayaz-2.webp'],
			external_links: [
				{
					url: 'https://github.com/keplersystems/bayaz',
					label: 'GitHub'
				}
			],
			tags: ['Python', 'SQLite', 'SvelteKit'],
			description:
				'Bayaz is a place to read Urdu poetry. It has over 250,000 works in Urdu, Hindi and Roman script, with a built-in dictionary for difficult words.'
		},
		{
			role: 'Rex',
			href: 'https://git.reseam.app/reseam/rex',
			timespan: 'November 2026 - Present',
			external_links: [
				{
					url: 'https://git.reseam.app/reseam/rex',
					label: 'Source'
				}
			],
			tags: ['Rust', 'MCP', 'Reverse Engineering'],
			description:
				'Rex is a reverse engineering tool for Android apps. Search an APK for a string, see what calls a method, or compare a method between two versions of the app. It runs in the terminal and has an MCP server for AI agents.'
		},
		{
			role: 'Social Archiver',
			href: 'https://github.com/Aunali321/social-archiver',
			timespan: 'March 2026 - Present',
			external_links: [
				{
					url: 'https://github.com/Aunali321/social-archiver',
					label: 'GitHub'
				}
			],
			tags: ['Python', 'Svelte', 'SQLite'],
			description:
				"Social Archiver backs up your likes and saved posts from Instagram, Reddit and X. You can search all of them in one place, even by what's in a photo or video."
		}
	],
	contact_links: [
		{
			title: 'Mail',
			text: 'hello@auna.li',
			href: 'mailto:hello@auna.li',
			ctaText: 'Contact',
			icon: "<svg class='h-11 w-11 text-gray-900 dark:text-gray-300' aria-hidden='true' fill='none' stroke='currentColor' stroke-width='2.5' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'> <path d='M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75' stroke-linecap='round' stroke-linejoin='round' /> </svg>"
		},
		{
			title: 'Discord',
			text: '@cossale',
			href: 'https://discord.com/users/164673069212893184',
			ctaText: 'Message',
			icon: "<i class='text-5xl fa-brands fa-discord text-gray-900 dark:text-gray-300' />"
		},
		// {
		//     title: "Telegram",
		//     text: "t.me/AunAli121",
		//     href: "https://t.me/AunAli121",
		//     ctaText: "Message",
		//     icon: "<i class='text-5xl fa-brands fa-telegram text-gray-900 dark:text-gray-300' />"
		// },
		{
			title: 'GitHub',
			text: 'github.com/Aunali321',
			href: 'https://github.com/Aunali321',
			ctaText: 'Follow',
			icon: "<i class='text-5xl fa-brands fa-github text-gray-900 dark:text-gray-300' />"
		},
		{
			title: 'Twitter',
			text: '@XCossale',
			href: 'https://x.com/xcossale',
			ctaText: 'Follow',
			icon: "<i class='text-5xl fa-brands fa-twitter text-gray-900 dark:text-gray-300' />"
		}
	]
};
