import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Le serveur (dossier backend) répond aux adresses /api pendant le développement.
  server: { proxy: { '/api': 'http://127.0.0.1:3001' } },
})
