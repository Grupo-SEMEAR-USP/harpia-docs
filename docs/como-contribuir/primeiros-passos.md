# Primeiros Passos

Esta página mostra como rodar a documentação no seu computador e onde fica cada coisa no repositório.

## Pré-requisitos

* **[Node.js](https://nodejs.org/) 20 ou mais novo.** O `npm` já vem junto com ele.
* **[Git](https://git-scm.com/)**, para baixar o repositório e enviar mudanças.

Para conferir se estão instalados:

```bash
node -v
npm -v
git --version
```

## Rodando localmente

Baixe o repositório e entre na pasta:

```bash
git clone https://github.com/Grupo-SEMEAR-USP/harpia-docs.git
cd harpia-docs
```

Instale as dependências. Só é preciso na primeira vez e quando o `package.json` mudar:

```bash
npm install
```

Abra a prévia do site:

```bash
npm start
```

O site abre em `http://localhost:3000/harpia-docs/` e se atualiza quando você salva uma página. Para parar, aperte `Ctrl+C` no terminal.

:::note[A busca não funciona no `npm start`]
O índice da busca só é criado quando o site é gerado por completo. Para testar a busca, use os comandos da próxima seção.
:::

## Testando a versão final

Antes de enviar uma mudança, gere o site como ele será publicado:

```bash
npm run build
npm run serve
```

* **`npm run build`** gera o site na pasta `build/`. Se houver um link quebrado, ele para e mostra em qual página está o problema.
* **`npm run serve`** abre o site gerado, já com a busca funcionando.

## Estrutura do repositório

```text
├── docs/                    Páginas da documentação, em Markdown
├── menu/                    Menu lateral, com um arquivo por seção
├── sidebars.ts              Ordem das seções no menu lateral
├── static/img/              Imagens e logo
├── src/
│   ├── css/custom.css       Cores, fonte e aparência
│   └── busca-sem-acentos/   Faz a busca ignorar acentos
├── docusaurus.config.ts     Configuração geral do site
└── package.json             Dependências e comandos
```

Na maior parte do tempo você só vai mexer em `docs/`, `menu/` e `static/img/`.

As pastas `node_modules/`, `build/` e `.docusaurus/` são geradas automaticamente. Elas não vão para o Git e não devem ser editadas.

## Quando reiniciar o `npm start`

Mudanças nas páginas aparecem na hora. Pare com `Ctrl+C` e rode `npm start` de novo quando:

* mudar um arquivo da pasta `menu/`;
* instalar ou remover uma dependência;
* a prévia não mostrar uma mudança que você fez.

## Próximo passo

Veja a [Sintaxe Markdown](./sintaxe-markdown.md) para saber como escrever as páginas, ou vá direto para [Adicionando Páginas](./adicionando-paginas.md).
