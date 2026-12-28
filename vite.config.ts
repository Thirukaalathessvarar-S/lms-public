import react from '@vitejs/plugin-react'
import { defineConfig , type Plugin } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

// Pyodide loads its own files at run time , so they are served at /pyodide/ in dev and copied there on build
const PYODIDE_FILES = ['pyodide.asm.mjs' , 'pyodide.asm.wasm' , 'python_stdlib.zip' , 'pyodide-lock.json']

function pyodideFiles(): Plugin {
  const folder = fileURLToPath(new URL('./node_modules/pyodide/' , import.meta.url))
  return {
    name: 'pyodide-files',
    configureServer(server) {
      server.middlewares.use((request , response , next) => {
        const name = request.url?.split('?')[0].replace('/pyodide/' , '') ?? ''
        if (!request.url?.startsWith('/pyodide/') || !PYODIDE_FILES.includes(name)) {
          next()
          return
        }
        const type = name.endsWith('.wasm') ? 'application/wasm' : name.endsWith('.mjs') ? 'text/javascript' : name.endsWith('.json') ? 'application/json' : 'application/zip'
        response.setHeader('Content-Type' , type)
        response.end(readFileSync(folder + name))
      })
    },
    generateBundle() {
      PYODIDE_FILES.forEach((name) => {
        this.emitFile({ type: 'asset' , fileName: `pyodide/${name}` , source: readFileSync(folder + name) })
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react() , tailwindcss() , pyodideFiles()],
  server: { port: 5173 , strictPort: true },
  optimizeDeps: { exclude: ['pyodide'] },
})
