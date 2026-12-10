import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import { google } from 'laravel-vite-plugin/fonts';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
    plugins: [
        laravel({
            input: ['resources/css/app.css'],
            refresh: true,
            // Font diunduh saat build dan disajikan dari server sendiri.
            fonts: [
                google('Inter', { weights: [400, 500, 600, 700], optimizedFallbacks: false }),
                google('Plus Jakarta Sans', { weights: [600, 700, 800], optimizedFallbacks: false }),
                google('JetBrains Mono', { weights: [500, 600], optimizedFallbacks: false }),
            ],
        }),
        tailwindcss(),
    ],
    server: {
        watch: {
            ignored: ['**/storage/framework/views/**'],
        },
    },
});
