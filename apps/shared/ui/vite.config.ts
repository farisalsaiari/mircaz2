import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';
import preact from '@preact/preset-vite';

export default defineConfig({
    plugins: [
        preact(),
        dts({
            insertTypesEntry: true,
        }),
    ],
    build: {
        lib: {
            entry: 'src/index.ts',    // your shared UI entry file
            name: 'UiShared',
            formats: ['es', 'cjs'],
            fileName: (format) => `index.${format}.js`
        },
        rollupOptions: {
            external: ['preact', 'clsx'],
            output: {
                globals: {
                    preact: 'Preact',
                    clsx: 'clsx'
                }
            }
        }
    }
});
