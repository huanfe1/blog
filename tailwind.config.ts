import { iconsPlugin } from '@egoist/tailwindcss-icons';
import mingcute from '@iconify-json/mingcute/icons.json';
import typography from '@tailwindcss/typography';
import type { Config } from 'tailwindcss';

const config: Config = {
    content: ['./components/**/*.{js,ts,jsx,tsx,mdx}', './app/**/*.{js,ts,jsx,tsx,mdx}'],
    plugins: [
        iconsPlugin({
            collections: { mingcute },
        }),
        typography(),
    ],
    darkMode: 'class',
    theme: {
        extend: {
            typography: {
                DEFAULT: {
                    css: {
                        '--tw-prose-body': 'inherit',
                        '--tw-prose-headings': 'inherit',
                        '--tw-prose-code': 'inherit',
                        '--tw-prose-bold': 'inherit',
                        '--tw-prose-invert-body': 'inherit',
                        '--tw-prose-invert-headings': 'inherit',
                        '--tw-prose-invert-code': 'inherit',
                        '--tw-prose-invert-bold': 'inherit',
                    },
                },
            },
        },
    },
};

export default config;
