import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react({
    babel: {
      plugins: [
        // other Babel plugins
        [
          "@locator/babel-jsx/dist",
          {
            env: "development",
          },
        ],
      ],
    },
  })],
  server: {
    host: '0.0.0.0', // Listen on all network interfaces (allows mobile access)
    port: 5173,
  },
})
