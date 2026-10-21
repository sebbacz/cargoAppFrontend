import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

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

  {
    files: ['src/components/**', 'src/context/**', 'src/hooks/**', 'src/lib/**', 'src/types/**', 'src/utils/**'],
    rules: {
      'no-restricted-imports': ['error', {
        patterns: [{group: ['@/features/**', '@/pages/**'], message: 'Shared code imports no features or pages.'}],
      }],
    },
  },
  {
    files: ['src/features/**'],
    rules: {
      'no-restricted-imports': ['error', {
        patterns: [{group: ['@/features/**', '@/pages/**'], message: 'A feature imports only shared code.'}],
      }],
    },
  },
])
