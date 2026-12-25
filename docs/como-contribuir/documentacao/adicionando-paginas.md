# Adicionando Páginas

Uma página nova precisa de duas coisas: o arquivo em `docs/` e uma linha no menu, em `menu/`.

## Nova página em uma seção que já existe

Neste exemplo, vamos criar a página **Calibração** dentro da seção **Seção 1**:

**1. Crie o arquivo.** Ele deve ficar na pasta da seção, com um título na primeira linha:

```md title="docs/seccao1/calibracao.md"
# Calibração

Conteúdo da página.
```

**2. Adicione a página ao menu.** No arquivo correspondente a seção, na pasta `menu/`, inclua o caminho dela em `items`, sem `docs/` e sem `.md`:

```ts title="menu/seccao1.ts" {4}
items: [
    'seccao1/primeira-pagina',
    'seccao1/segunda-pagina',
    'seccao1/calibracao',
],
```

A ordem dessa lista acima é a ordem que aparece no menu.

**3. Reinicie o `npm start`.** Ele não percebe sozinho as mudanças na pasta `menu/`.

:::tip[A página não apareceu no menu?]
Uma página que não está em nenhum arquivo de `menu/` continua acessível pelo endereço, mas não aparece no menu lateral. Confira se o caminho foi incluído.
:::

## Nova seção

Neste exemplo, vamos criar a seção **Simulação** com as páginas **Instação** e **Gazebo**:

**1. Crie a pasta da seção com as páginas e arquivos:**

```text {3}
docs/
└── simulacao/
    ├── index.md
    ├── instalacao.md
    └── gazebo.md
```

:::warning[`index.md`]
A presença de um `index.md` é indispensável. Ele é a página que abre ao clicarmos no nome da seção no menu lateral. A criação de seções sem páginas é possível, mas desencorajada para preservar a uniformidade de estilo do site. 
:::

**2. Crie o arquivo do menu:** Na pasta `/menu/` crie um arquivo `.ts` com o nome correspondente a seção (no nosso caso, `simulacao.ts`), utilizando o seguinte *template*:

```ts title="menu/simulacao.ts"
import type {ItemDoMenu} from './tipos';

const simulacao: ItemDoMenu = {
    type: 'category',
    label: 'Simulação',
    link: {
        type: 'doc',
        id: 'simulacao/index',
    },
    items: [
        'simulacao/instalacao',
        'simulacao/gazebo',
    ],
};

export default simulacao;
```

* **`label`** é o nome que aparece no menu.
* **`link`** é a página que abre ao clicar no nome. Sem ele, clicar só abre e fecha a lista.
* **`items`** são as páginas da seção.

**3. Inclua a seção no arquivo `sidebars.ts`:**

```ts title="sidebars.ts" {4,11}
import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';
import seccao1 from './menu/seccao1';
import comoContribuir from './menu/comoContribuir';
import simulacao from './menu/simulacao';

const sidebars: SidebarsConfig = {
    tutorialSidebar: [
        'intro',
        seccao1,
        comoContribuir,
        simulacao,
    ],
};

export default sidebars;
```

## Subseção

Uma seção pode ter outra dentro. Basta colocar um bloco `category` no lugar de uma página no arquivo corresponde à seção na pasta `menu/`:

```ts title="menu/simulacao.ts" {3-10}
items: [
    'simulacao/instalacao',
    {
        type: 'category',
        label: 'Mundos',
        items: [
            'simulacao/mundos/vazio',
            'simulacao/mundos/obstaculos',
        ],
    },
],
```

## Imagens

Para adicionar uma imagem em qualquer `.md` na documentação, coloque o arquivo em `static/img/` e use o caminho sem o `static`:

```md
![Drone no simulador](/img/simulador.png)
```

## Renomeando ou removendo uma página

Ao mudar o nome de um arquivo ou apagá-lo, atualize também:

1. o caminho dele no arquivo de `menu/`;
2. os links de outras páginas que apontam para ele.

O endereço da página vem do nome do arquivo, então links de fora para o endereço antigo deixam de funcionar.

## Conferindo

```bash
npm run build
npm run serve
```

O primeiro comando falha se houver um link para uma página que não existe ou um caminho errado no menu, e a mensagem indica onde está o problema.

Confira também:

* [ ] A página aparece no lugar certo do menu.
* [ ] Os comandos foram testados.
* [ ] As imagens aparecem bem nos dois temas.

Se você instalou ou atualizou uma dependência, tenha certeza de incluir também o `package.json` e o `package-lock.json`, sempre juntos.

Depois, veja [como abrir um *pull request*](../issues-e-pull-requests.md#como-abrir-um-pull-request). Quando ele é aceito, o site é atualizado sozinho em alguns minutos.
