import {fileURLToPath} from 'node:url';
import {defineConfig} from 'vite';
import jahiaFederationPlugin from '@jahia/vite-federation-plugin';
import sbom from 'rollup-plugin-sbom';

const mock = file => fileURLToPath(new URL(`./src/javascript/__mocks__/${file}`, import.meta.url));

export default defineConfig(({mode}) => ({
    build: {
        outDir: 'src/main/resources/javascript/apps'
    },
    // The federation plugin forces a production build of React, so Vitest runs without it
    plugins: mode === 'test' ? [] : [
        // `ckeditor5` is resolved as a remote (appShell.remotes.richtextCkeditor5) by the plugin
        jahiaFederationPlugin({
            exposes: {
                './init': './src/javascript/init.js'
            }
        }),
        sbom({specVersion: '1.4', rootComponentType: 'library', outDir: 'bom'})
    ],
    test: {
        environment: 'jsdom',
        globals: true,
        include: ['src/javascript/**/*.test.{js,jsx}'],
        setupFiles: ['./src/javascript/__mocks__/setupTests.js'],
        clearMocks: true,
        alias: [
            // Redirect the editor, its React wrapper and moonstone to lightweight stubs
            {find: /^ckeditor5$/, replacement: mock('ckeditor5.js')},
            {find: /^@ckeditor\/ckeditor5-react$/, replacement: mock('ckeditor5-react.jsx')},
            {find: /^@jahia\/moonstone$/, replacement: mock('moonstone.jsx')}
        ]
    }
}));
