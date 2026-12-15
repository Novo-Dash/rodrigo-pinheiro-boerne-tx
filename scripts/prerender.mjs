// Depois do vite build: index.html ganha a página principal já renderizada; spa.html fica vazio para /book e /back-to-school.
import fs from 'node:fs'

// o kit (src/nd/tracking.ts) lê window e document.cookie ao carregar; no Node basta um objeto vazio
globalThis.window ??= {}
globalThis.document ??= { cookie: '' }

const { render } = await import('../dist-ssr/prerender.js')
const html = fs.readFileSync('dist/index.html', 'utf8')
const root = '<div id="root"></div>'
if (!html.includes(root)) throw new Error('prerender: <div id="root"></div> não encontrado em dist/index.html')
const page = render()
if (!page.includes('<h1')) throw new Error('prerender: o hero não saiu no HTML')
fs.writeFileSync('dist/spa.html', html)
fs.writeFileSync('dist/index.html', html.replace(root, `<div id="root">${page}</div>`))
fs.rmSync('dist-ssr', { recursive: true })
console.log(`prerender: index.html com ${Math.round(page.length / 1024)} KB de HTML da página`)
