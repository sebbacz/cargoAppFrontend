import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import {defineConfig, globalIgnores} from 'eslint/config'

export default defineConfig([
    globalIgnores(['dist']),
    {
        files: ['**/*.{ts,tsx}'],
        extends: [
            js.configs.recommended,
            tseslint.configs.recommended,
            reactHooks.configs.flat.recommended,
            reactRefresh.configs.vite,
        ],
        languageOptions: {
            globals: globals.browser,
        },
    },

    //only App.tsx routes to a page, nothing else imports one
    {
        files: ['src/components/**', 'src/hooks/**', 'src/context/**'],
        rules: {
            'no-restricted-imports': ['error', {
                patterns: [{
                    group: ['@/pages/**', '../pages/**'],
                    message: 'Nothing imports a page; only App.tsx routes to them.',
                }],
            }],
        },
    },
    // code without UI imports no components and no pages
    {
        files: ['src/api/**', 'src/lib/**', 'src/types/**', 'src/utils/**'],
        rules: {
            'no-restricted-imports': ['error', {
                patterns: [{
                    group: ['@/pages/**', '@/components/**', '../pages/**', '../components/**'],
                    message: 'api, lib, types and utils hold no UI: they import no components or pages.',
                }],
            }],
        },
    },
])
