# Começando do Zero

Como esta documentação foi criada, e o que fazer para montar uma parecida em outro projeto.

O site usa o [Docusaurus](https://docusaurus.io/), que transforma arquivos Markdown em um site pronto para publicar.

## 1. Criar o projeto

Com o [Node.js](https://nodejs.org/) instalado:

```bash
npx create-docusaurus@latest minha-documentacao classic --typescript
cd minha-documentacao
npm start
```

O modelo `classic` já vem com menu lateral, tema claro e escuro e páginas de exemplo.

## 2. Remover os exemplos

Esta documentação não tem blog nem página inicial separada: ela abre direto na introdução.

```bash
rm -r blog docs/* src/pages src/components
```

Crie a primeira página. O `slug: /` faz dela a página que abre o site:

```md title="docs/intro.md"
---
slug: /
sidebar_position: 1
---

# Sobre o projeto

Conteúdo da introdução.
```

## 3. Configurar o site

Estas são as principais mudanças no `docusaurus.config.ts`:

```ts title="docusaurus.config.ts"
i18n: {
  defaultLocale: 'pt-BR', // botões e mensagens em português
  locales: ['pt-BR'],
},

presets: [
  [
    'classic',
    {
      docs: {
        routeBasePath: '/',     // páginas em /..., e não em /docs/...
        sidebarPath: './sidebars.ts',
        sidebarCollapsed: true, // seções do menu começam fechadas
      },
      blog: false,
      theme: {
        customCss: './src/css/custom.css',
      },
    } satisfies Preset.Options,
  ],
],
```

Em `themeConfig`:

* apague o bloco `footer`, para não ter rodapé;
* apague de `navbar.items` os itens `Tutorial` e `Blog`;
* em `colorMode`, use `respectPrefersColorScheme: false`, para o botão alternar só entre claro e escuro.

Troque também `title`, `logo` e `favicon`. As imagens ficam em `static/img/`.

## 4. Montar o menu lateral

O menu foi dividido em um arquivo por seção, dentro de `menu/`, para o `sidebars.ts` não crescer demais. O arquivo `tipos.ts` faz o editor avisar quando há um erro neles:

```ts title="menu/tipos.ts"
import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// Um item do menu: página, seção ou link
export type ItemDoMenu = Extract<SidebarsConfig[string], readonly unknown[]>[number];
```

O formato dos outros arquivos está em [Adicionando Páginas](./adicionando-paginas.md#nova-seção).

## 5. Adicionar a busca

```bash
npm install docusaurus-lunr-search
```

O plugin diferencia letras com e sem acento. Para "instalacao" encontrar "instalação", copie a pasta `src/busca-sem-acentos` deste repositório. Depois, ligue os dois:

```ts title="docusaurus.config.ts"
plugins: [
  './src/busca-sem-acentos',
  ['docusaurus-lunr-search', {indexBaseUrl: true}],
],
```

O `indexBaseUrl` inclui na busca a página que abre o site.

## 6. Ajustar a aparência

As cores, a fonte e o estilo do menu estão em `src/css/custom.css`. O menu foi inspirado na [documentação da PX4](https://docs.px4.io/main/en/), e as cores seguem a paleta do Grupo SEMEAR.

Para reaproveitar o visual, instale a fonte e copie o arquivo:

```bash
npm install @fontsource-variable/inter
```

Para trocar as cores, comece por `--ifm-color-primary` e suas variações. Há um bloco para o tema claro, `:root`, e outro para o escuro, `[data-theme='dark']`.

:::tip[Verde diferente em cada tema]
O verde do grupo, `#008040`, tem pouco contraste em texto sobre fundo escuro. Por isso o tema escuro usa um tom mais claro, `#00b35a`.
:::

## 7. Publicar no GitHub Pages

**Ajuste os endereços** no `docusaurus.config.ts`. O `baseUrl` depende do nome do repositório:

| Repositório         | `url`                       | `baseUrl`         |
| ------------------- | --------------------------- | ----------------- |
| `usuario.github.io` | `https://usuario.github.io` | `/`               |
| `outro-nome`        | `https://usuario.github.io` | `/outro-nome/`    |

**Crie o arquivo que publica o site** a cada envio para a `main`:

```yaml title=".github/workflows/deploy.yml"
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: 24
          cache: npm
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v5
        with:
          path: build

  deploy:
    needs: build
    runs-on: ubuntu-latest
    permissions:
      pages: write
      id-token: write
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v5
```

**Ative no GitHub**, em **Settings → Pages → Source → GitHub Actions**. Depois do primeiro envio, acompanhe a publicação na aba **Actions**.

## Referências

* [Documentação do Docusaurus](https://docusaurus.io/docs)
* [Publicação no GitHub Pages](https://docusaurus.io/docs/deployment#deploying-to-github-pages)
* [docusaurus-lunr-search](https://github.com/praveenn77/docusaurus-lunr-search)
