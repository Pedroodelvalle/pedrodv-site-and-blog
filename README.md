# Blog de Pedro Del Valle

Este é o meu blog pessoal, construído com base no template "Portfolio Blog Starter" da Vercel. O projeto foi feito para compartilhar coisas legais que eu gosto de escrever.

Em breve estará em produção. 

## 🛠️ Tecnologias Utilizadas

- **Next.js 14** (App Router)
- **MDX e Markdown** para conteúdo
- **Tailwind CSS v4** para estilização
- **TypeScript** para tipagem
- **Fonte Geist** para tipografia moderna
- **Vercel Analytics e Speed Insights**
- **Sugar High** para syntax highlighting
- **Next MDX Remote** para renderização de MDX

## ✨ Funcionalidades

- ✅ Suporte completo a MDX e Markdown
- ✅ Otimizado para SEO (sitemap, robots, JSON-LD)
- ✅ Feed RSS automático
- ✅ Imagens OG dinâmicas
- ✅ Syntax highlighting para código
- ✅ Tema escuro/claro com toggle
- ✅ Design responsivo
- ✅ Performance otimizada

## 📸 Demonstração

### Página Inicial
![Página inicial do blog](assets/images/blog-homepage.png)

### Página do Artigo
![Página de artigo completo](assets/images/blog-article-page.png)

### Modo Claro
![Interface em modo claro](assets/images/blog-light-mode.png)

### Modo Escuro
![Interface em modo escuro](assets/images/blog-dark-mode.png)

## 🚀 Como Executar

### Pré-requisitos
- Node.js 18+
- pnpm

### Instalação e Execução

1. Clone o repositório:
```bash
git clone <url-do-repositorio>
cd blog
```

2. Instale as dependências:
```bash
pnpm install
```

3. Execute em modo desenvolvimento:
```bash
pnpm dev
```

4. Abra [http://localhost:3000](http://localhost:3000) no navegador

### Deploy

Este projeto é otimizado para deploy na Vercel:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=<url-do-seu-repositorio>)

## 📝 Estrutura do Projeto

```
blog/
├── app/
│   ├── blog/
│   │   ├── [slug]/
│   │   ├── posts/
│   │   └── utils.ts
│   ├── components/
│   ├── global.css
│   └── layout.tsx
├── assets/
│   └── images/
└── package.json
```

## 🎨 Personalização

O blog foi personalizado com:
- Tema de cores personalizado
- Toggle de modo escuro/claro
- Tipografia otimizada
- Layout responsivo
- Componentes customizados para MDX

## 📄 Licença

Este projeto é baseado no template da Vercel e foi adaptado sob a licença MIT.
