import restart from 'vite-plugin-restart'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default {
    root: 'src/', // Sources files (typically where index.html is)
    publicDir: '../static/', // Path from "root" to static assets (files that are served as they are)
    server:
    {
        host: true, // Open to local network and display URL
        open: !('SANDBOX_URL' in process.env || 'CODESANDBOX_HOST' in process.env) // Open if it's not a CodeSandbox
    },
    build:
    {
        outDir: '../dist', // Output in the dist/ folder
        emptyOutDir: true, // Empty the folder first
        sourcemap: true, // Add sourcemap
        chunkSizeWarningLimit: 750, // three.js lives in its own lazy chunk
        rollupOptions:
        {
            output:
            {
                // Keep the WebGL stack in its own chunk so the DOM shell paints first
                manualChunks:
                {
                    three: [ 'three' ],
                    r3f: [ '@react-three/fiber', '@react-three/drei' ]
                }
            }
        }
    },
    plugins:
    [
        react(),
        tailwindcss(),
        restart({ restart: [ '../static/**', ] }) // Restart server on static file change
    ],
}
