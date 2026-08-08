// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
    integrations: [
        starlight({
            title: '整哪样名堂的文档',
            favicon: '/favicon.jpg',
            social: [
                {
                    icon: 'github',
                    label: 'GitHub',
                    href: 'https://github.com/qianshun/docs',
                },
            ],

            sidebar: [
                {
                    label: '新闻联播学习',
                    items: [
                        {
                            autogenerate: {
                                directory: 'xinwenlianbo',
                            },
                        },
                    ],
                },
            ],
        }),
    ],
});