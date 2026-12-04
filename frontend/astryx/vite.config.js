import {defineConfig} from 'vite';
import {fileURLToPath} from 'node:url';
export default defineConfig({define:{'process.env.NODE_ENV':JSON.stringify('production')},build:{outDir:'../../static/astryx',emptyOutDir:true,lib:{entry:fileURLToPath(new URL('./main.jsx',import.meta.url)),formats:['es'],fileName:()=> 'app.js',cssFileName:'app'},rolldownOptions:{output:{codeSplitting:false},onwarn(warn,handler){if(warn.code!=='MODULE_LEVEL_DIRECTIVE')handler(warn)}},chunkSizeWarningLimit:1700}});
