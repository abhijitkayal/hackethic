import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from "path"
import { fileURLToPath } from "url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },

  // ✅ ADD THIS PART ✅
  server: {
    proxy: {
      "/insta-api": {
        target: "https://insta-info-xi.vercel.app",
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/insta-api/, ""),
      },
    },
     port: 5173,
    allowedHosts: [
      'localhost',
      '127.0.0.1',
      'clustered-john-unseen.ngrok-free.dev' // 👈 your ngrok domain here
    ]
  },
})
// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'

// export default defineConfig({
//   plugins: [react()],
//   server: {
    // port: 5173,
    // allowedHosts: [
    //   'localhost',
    //   '127.0.0.1',
    //   'clustered-john-unseen.ngrok-free.dev' // 👈 your ngrok domain here
    // ]
//   }
// })

