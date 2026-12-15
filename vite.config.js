import { renderArticle } from './article.mjs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: './',
  plugins: [tailwindcss(), {
    name: 'engineering-blog',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use(async (req,res,next) => {
        const path = req.url.split('?')[0].slice(1)
        if (!/^blog(\/|$)/.test(path)) return next()
        try {
          const { Blog, pages } = await server.ssrLoadModule('/src/components/Blog.jsx')
          const page = pages.find(p => p.path === path || p.path === path + '/')
          if (!page) return res.writeHead(404).end('Article not found')
          if (path !== page.path) return res.writeHead(302,{Location:'/'+page.path}).end()
          res.setHeader('Content-Type','text/html; charset=utf-8')
          res.end(page.post ? renderArticle(page) : '<!doctype html>'+renderToStaticMarkup(createElement(Blog,{page,css:'/style.css?direct'})))
        } catch (error) { next(error) }
      })
    },
  }, {
    name: 'offline-preview',
    apply: 'build',
    // The single entry has no dynamic chunks. Classic scripts also run from file URLs.
    transformIndexHtml: {
      order: 'post',
      handler(html) {
        return html.replace('type="module" crossorigin', 'defer').replace('stylesheet" crossorigin', 'stylesheet"')
      }
    }
  }],
  build: { cssCodeSplit:false, rolldownOptions: { output: { format: 'iife' } } }
})

