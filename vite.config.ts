import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
export default defineConfig({ plugins: [react()],
  // Porta fixa: o histórico do navegador é separado por endereço e porta.
  server: { port: 5173, strictPort: true },
  preview: { port: 4173, strictPort: true },
})
