import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'

export default defineConfig({
  plugins: [react()],
  server: { allowedHosts: true },
  preview: { allowedHosts: true },
  build: { rollupOptions: { input: {
    index: resolve(__dirname, 'index.html'),
    chat: resolve(__dirname, 'chat.html'),
    deposit: resolve(__dirname, 'deposit-complaint.html'),
    withdrawal: resolve(__dirname, 'withdrawal-complaint.html'),
    email: resolve(__dirname, 'email-complaint.html'),
    about: resolve(__dirname, 'about.html'),
    terms: resolve(__dirname, 'terms.html'),
  } } },
})
