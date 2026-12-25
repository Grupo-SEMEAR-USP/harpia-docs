# Harpia Docs

[![Publicação do site](https://github.com/Grupo-SEMEAR-USP/harpia-docs/actions/workflows/deploy.yml/badge.svg)](https://github.com/Grupo-SEMEAR-USP/harpia-docs/actions/workflows/deploy.yml)

Documentação do [Harpia](https://github.com/PedrohvFreitas/harpia-2.0), pacote de voo *open-source* voltado ao gerenciamento automático de trajetórias e à integração com a *stack* [PX4](https://docs.px4.io/main/). O projeto é desenvolvido pelo núcleo de robótica aérea do [Grupo SEMEAR](https://github.com/Grupo-SEMEAR-USP), da [EESC/USP](https://eesc.usp.br/).

**Acesse o site: [grupo-semear-usp.github.io/harpia-docs](https://grupo-semear-usp.github.io/harpia-docs/)**

Este repositório contém só a documentação. O código fica no [repositório do Harpia](https://github.com/PedrohvFreitas/harpia-2.0).

## Como contribuir

* **Erro ou algo faltando na documentação?** [Abra uma *issue*](https://github.com/Grupo-SEMEAR-USP/harpia-docs/issues).
* **Problema no funcionamento do Harpia?** Abra a *issue* no [repositório do código](https://github.com/PedrohvFreitas/harpia-2.0/issues).
* **Quer corrigir ou escrever uma página?** Veja [Issues e pull requests](https://grupo-semear-usp.github.io/harpia-docs/como-contribuir/issues-e-pull-requests).

O guia completo está em [Como Contribuir](https://grupo-semear-usp.github.io/harpia-docs/como-contribuir/).

## Rodando localmente

É preciso ter o [Node.js](https://nodejs.org/) 20 ou mais novo.

```bash
git clone https://github.com/Grupo-SEMEAR-USP/harpia-docs.git
cd harpia-docs
npm install
npm start
```

O site abre em `http://localhost:3000/harpia-docs/` e se atualiza quando você salva uma página.

A busca só funciona na versão final. Para testá-la, e para conferir se não há links quebrados antes de enviar uma mudança:

```bash
npm run build
npm run serve
```

## Estrutura

| Caminho                | O que tem                                        |
| ---------------------- | ------------------------------------------------ |
| `docs/`                | Páginas da documentação, em Markdown             |
| `menu/`                | Menu lateral, com um arquivo por seção           |
| `sidebars.ts`          | Ordem das seções no menu lateral                 |
| `static/img/`          | Imagens e logo                                   |
| `src/`                 | Aparência do site e ajuste da busca para acentos |
| `docusaurus.config.ts` | Configuração geral do site                       |

Para criar uma página ou uma seção, veja [Adicionando Páginas](https://grupo-semear-usp.github.io/harpia-docs/como-contribuir/documentacao/adicionando-paginas).

## Publicação

Cada mudança que entra na `main` é publicada automaticamente pelo GitHub Actions, com o arquivo [`deploy.yml`](.github/workflows/deploy.yml).

O site é feito com [Docusaurus](https://docusaurus.io/).
