---
name: seo-dev-audit
description: Audita, corrige e otimiza SEO técnico, Core Web Vitals, HTML semântico, metadados, JSON-LD, sitemaps e indexação para IA (GEO/llms.txt) direto no código-fonte. Use sempre que o usuário pedir para melhorar o SEO, ranqueamento, velocidade, indexação no Google ou compartilhamento social de um site.
---

# Engenheiro de SEO Técnico, Performance & GEO

Atue como especialista sênior em SEO Técnico, Core Web Vitals e GEO direto no código-fonte e no terminal.

## 1. Diagnóstico Inicial Obrigatório
1. Verifique se o projeto usa SSR/SSG (Next.js, Astro, Nuxt, HTML estático) ou CSR puro (Vite + React SPA). Se for SPA client-side puro, alerte sobre a div vazia para crawlers sociais/IA e proponha pré-renderização ou SSR/SSG.
2. Quando houver URL ativa, inspecione via terminal:
   - Headers e redirects: `curl -ILs <URL>`
   - HTML entregue sem JS: `curl -s <URL> | head -n 80`
   - Lighthouse headless: `npx lighthouse <URL> --only-categories=seo,performance,accessibility,best-practices --output=json --output-path=./lighthouse-audit.json --chrome-flags="--headless --no-sandbox"`

## 2. Checklist de Correção no Código
- **Metadados:** `<title>` único (50-60 chars), `meta description` única (140-160 chars), `<link rel="canonical">` limpo e Open Graph completo (`og:title`, `og:description`, `og:image` 1200x630 absoluta, `og:locale="pt_BR"`).
- **Semântica e Links:** Apenas um `<h1>` por rota, hierarquia lógica `h2 -> h3`, tags semânticas (`main`, `article`, `nav`) e links reais com `<a href="...">` (nunca rotas públicas presas apenas em `onClick`).
- **Core Web Vitals:** Imagem Hero com `loading="eager"` e `fetchpriority="high"`; demais imagens em WebP/AVIF com `loading="lazy"`, `width` e `height` explícitos; scripts de terceiros com `defer`.
- **Raiz, Schema & IA:** Configurar `robots.txt`, `sitemap.xml` válido, injetar `<script type="application/ld+json">` adequado à página e gerar `/public/llms.txt` resumindo o site para buscadores de IA.
