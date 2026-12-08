import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { createServer } from 'vite'

const outputDirectory = path.resolve('dist')
const template = await readFile(path.join(outputDirectory, 'index.html'), 'utf8')
const routerEsmEntry = path.resolve('node_modules/react-router-dom/dist/index.mjs')
const helmetEsmEntry = path.resolve('node_modules/react-helmet-async/lib/index.esm.js')
const cacheDirectory = path.join(tmpdir(), `oxford-dental-centre-vite-${process.pid}`)
const vite = await createServer({
  configFile: path.resolve('vite.config.js'),
  cacheDir: cacheDirectory,
  server: { middlewareMode: true },
  resolve: {
    alias: [
      { find: 'react-router-dom', replacement: routerEsmEntry },
      { find: 'react-helmet-async', replacement: helmetEsmEntry }
    ]
  },
  optimizeDeps: { noDiscovery: true, include: [] },
  appType: 'custom'
})

try {
  const [{ default: App }, { pageContent, services }, { StaticRouter }, { HelmetProvider }] = await Promise.all([
    vite.ssrLoadModule('/src/App.jsx'),
    vite.ssrLoadModule('/src/data.js'),
    vite.ssrLoadModule(routerEsmEntry),
    vite.ssrLoadModule(helmetEsmEntry)
  ])
  const routes = new Set([
    '/',
    '/services',
    '/book-appointment',
    ...Object.keys(pageContent),
    ...services.map(service => service.path)
  ])

  for (const route of routes) {
    const helmetContext = {}
    const app = createElement(
      HelmetProvider,
      { context: helmetContext },
      createElement(StaticRouter, { location: route }, createElement(App))
    )
    const content = renderToString(app)
    const helmet = helmetContext.helmet

    if (!helmet?.title?.toString()) {
      throw new Error(`Missing page title while pre-rendering ${route}`)
    }

    const head = [
      helmet.title.toString(),
      helmet.meta.toString(),
      helmet.link.toString(),
      helmet.script.toString()
    ].filter(Boolean).join('\n')
    const html = template
      .replace(/<title>[\s\S]*?<\/title>/i, '')
      .replace('<div id="root"></div>', `<div id="root">${content}</div>`)
      .replace('</head>', `${head}\n  </head>`)
    if (route !== '/') {
      await writeFile(path.join(outputDirectory, `${route.slice(1)}.html`), html)
    }

    const routeDirectory = route === '/'
      ? outputDirectory
      : path.join(outputDirectory, route.slice(1))
    await mkdir(routeDirectory, { recursive: true })
    await writeFile(path.join(routeDirectory, 'index.html'), html)
  }

  const helmetContext = {}
  const notFound = createElement(
    HelmetProvider,
    { context: helmetContext },
    createElement(StaticRouter, { location: '/__not_found__' }, createElement(App))
  )
  const content = renderToString(notFound)
  const helmet = helmetContext.helmet
  const head = [
    helmet.title.toString(),
    helmet.meta.toString(),
    helmet.link.toString().replace(/<link\b[^>]*rel=["']canonical["'][^>]*>/gi, ''),
    helmet.script.toString()
  ].filter(Boolean).join('\n')
  const html = template
    .replace(/<title>[\s\S]*?<\/title>/i, '')
    .replace('<div id="root"></div>', `<div id="root">${content}</div>`)
    .replace('</head>', `${head}\n  </head>`)

  await writeFile(path.join(outputDirectory, '404.html'), html)
  console.log(`Pre-rendered ${routes.size} pages and a 404 page.`)
} finally {
  await vite.close()
  await rm(cacheDirectory, { recursive: true, force: true })
}
