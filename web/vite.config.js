import {defineConfig} from 'vite'
export default defineConfig(({mode})=>({base:'./',server:{port:5188,strictPort:true},preview:{port:5188,strictPort:true},build:{chunkSizeWarningLimit:2000,copyPublicDir:mode!=='pages'}}))
