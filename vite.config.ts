import react, {reactCompilerPreset} from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import {fileURLToPath} from 'node:url'
import {defineConfig, loadEnv} from 'vite'

export default defineConfig(({mode}) => {
  // backend from .env
  const env = loadEnv(mode, process.cwd())

  return {
    plugins: [
      react(),
      babel({presets: [reactCompilerPreset({compilationMode: 'infer'})]}),
    ],
    resolve: {
      alias: {'@': fileURLToPath(new URL('./src', import.meta.url))},
    },
    server: {
      proxy: {
        '/api': {
          target: env.VITE_BACKEND_URL,
          changeOrigin: true,
        },
      },
    },
  }
})
