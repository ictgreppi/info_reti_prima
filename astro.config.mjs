// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
    site: 'https://ictgreppi.github.io',
    base: '/info_reti_prima', // (ricorda lo slash iniziale!)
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
                // --- PRIMA CATEGORIA ---
                {
                    label: '⚙️ Architettura & OS',
                    autogenerate: { directory: 'Lezioni/architettura-os' },                     
                    collapsed: true,                        
                    
                }, // <-- Virgola importantissima che separa le categorie!
                // --- SECONDA CATEGORIA ---
                {
                    label: '🧩 Algoritmi & Coding',   
                    autogenerate: { directory: 'Lezioni/algoritmi-coding' },                  
                    collapsed: true,                        
                    /*Qui vengono generate automaticamente le voci di menu per le lezioni di algoritmi e coding, basate sulla struttura delle cartelle e dei file presenti nella directory specificata.*/
                },
                {
                    label: '🐍 Programmazione in Python',   
                    autogenerate: { directory: 'Lezioni/python' },                  
                    collapsed: true,                        
                    /*Qui vengono generate automaticamente le voci di menu per le lezioni di python, basate sulla struttura delle cartelle e dei file presenti nella directory specificata.*/
                },
                {
                    label: '🌐 Reti di Comunicazione',
                    autogenerate: { directory: 'Lezioni/reti' },
                    collapsed: true,
                },
                {
                    label: '🤖 Educazione Civica',
                    collapsed: true,
                    items: [
                        { label: 'Uso consapevole della AI', link: '/civica/' },
                        { label: 'Sicurezza Informatica e Difesa Digitale', link: '/civica-sicurezza/' }
                    ]
                },
                {
                    label: '🧪 Laboratorio & Esercizi',
                    autogenerate: { directory: 'Lezioni/laboratorio' },
                    collapsed: true,
                }
            ],
        }),
    ],
});