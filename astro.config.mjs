// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
    site: 'https://ictgreppi.github.io',
    base: '/info_reti_prima', // (ricorda lo slash iniziale!)
    markdown: {
        gfm: true,
    },
    integrations: [
        starlight({
            title: 'Appunti di Informatica e reti per la Prima',
            head: [
                {
                    tag: 'link',
                    attrs: { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
                },
                {
                    tag: 'link',
                    attrs: { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: true },
                },
                {
                    tag: 'link',
                    attrs: {
                        rel: 'stylesheet',
                        href: 'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400;1,700&family=JetBrains+Mono:wght@400;600&display=swap',
                    },
                },
            ],
            tableOfContents: {
                minHeadingLevel: 2,
                maxHeadingLevel: 4,
            },
            logo: {
                src: './src/assets/greppi_net.png',
            },
            customCss: [
                './src/styles/custom.css',
            ],
            components: {
                ThemeSelect: './src/components/MenuToggle.astro',
                Footer: './src/components/PageFooter.astro',
            },
            sidebar: [
                {
                    label: '⚙️ Modulo 1 — Architettura & OS',
                    collapsed: true,
                    items: [
                        { slug: 'lezioni/architettura-os/00-overview1' },
                        { slug: 'lezioni/architettura-os/01-lezione11' },
                        { slug: 'lezioni/architettura-os/02-lezione12' },
                        { slug: 'lezioni/architettura-os/03-lezione13' },
                        { slug: 'lezioni/architettura-os/04-lezione14' },
                        { slug: 'lezioni/architettura-os/05-lezione15' },
                        { slug: 'lezioni/architettura-os/06-lezione16' },
                        { slug: 'lezioni/architettura-os/07-lezione17' },
                        { slug: 'lezioni/architettura-os/08-lezione18' },
                        { slug: 'lezioni/architettura-os/09-lezione19' },
                        { slug: 'lezioni/architettura-os/10-lezione110' },
                        { slug: 'lezioni/architettura-os/11-lezione111' },
                        { slug: 'lezioni/architettura-os/12-lezione112' },
                        { slug: 'lezioni/architettura-os/13-lezione113' },
                        { slug: 'lezioni/architettura-os/14-ripasso1' },
                        {
                            label: '🧪 Laboratorio Modulo 1',
                            collapsed: false,
                            autogenerate: { directory: 'Lezioni/architettura-os/lab' },
                        },
                    ],
                },
                {
                    label: '🧩 Modulo 2 — Algoritmi & Coding',
                    collapsed: true,
                    items: [
                        { slug: 'lezioni/algoritmi-coding/00-overview2' },
                        { slug: 'lezioni/algoritmi-coding/01-lezione21' },
                        { slug: 'lezioni/algoritmi-coding/02-lezione22' },
                        { slug: 'lezioni/algoritmi-coding/03-lezione23' },
                        { slug: 'lezioni/algoritmi-coding/04-lezione24' },
                        { slug: 'lezioni/algoritmi-coding/05-lezione25' },
                        { slug: 'lezioni/algoritmi-coding/06-lezione26' },
                        { slug: 'lezioni/algoritmi-coding/07-lezione27' },
                        { slug: 'lezioni/algoritmi-coding/09-ripasso2' },
                        {
                            label: '🧪 Laboratorio Modulo 2',
                            collapsed: false,
                            autogenerate: { directory: 'Lezioni/algoritmi-coding/lab' },
                        },
                    ],
                },
                {
                    label: '🐍 Modulo 3 — Programmazione in Python',
                    collapsed: true,
                    items: [
                        { slug: 'lezioni/python/00-overview3' },
                        { slug: 'lezioni/python/01-lezione31' },
                        { slug: 'lezioni/python/02-lezione32' },
                        { slug: 'lezioni/python/03-lezione33' },
                        { slug: 'lezioni/python/04-lezione34' },
                        { slug: 'lezioni/python/05-lezione35' },
                        { slug: 'lezioni/python/06-lezione36' },
                        { slug: 'lezioni/python/07-lezione37' },
                        { slug: 'lezioni/python/08-lezione38' },
                        { slug: 'lezioni/python/09-ripasso3' },
                        {
                            label: '🧪 Laboratorio Modulo 3',
                            collapsed: false,
                            autogenerate: { directory: 'Lezioni/python/lab' },
                        },
                    ],
                },
                {
                    label: '🌐 Modulo 4 — Reti di Comunicazione',
                    collapsed: true,
                    items: [
                        { slug: 'lezioni/reti/00-overview4' },
                        { slug: 'lezioni/reti/01-lezione41' },
                        { slug: 'lezioni/reti/02-lezione42' },
                        { slug: 'lezioni/reti/03-lezione43' },
                        { slug: 'lezioni/reti/04-lezione44' },
                        { slug: 'lezioni/reti/05-lezione45' },
                        { slug: 'lezioni/reti/06-lezione46' },
                        { slug: 'lezioni/reti/07-ripasso4' },
                        {
                            label: '🧪 Laboratorio Modulo 4',
                            collapsed: false,
                            autogenerate: { directory: 'Lezioni/reti/lab' },
                        },
                    ],
                },
                {
                    label: '🤖 Educazione Civica',
                    collapsed: true,
                    items: [
                        { label: 'Uso consapevole dell’IA', link: '/civica/' },
                        { label: 'Sicurezza Informatica e Difesa Digitale', link: '/civica-sicurezza/' },
                    ],
                },
            ],
        }),
    ],
});
