# Boas Práticas

Algumas recomendações para a documentação continuar fácil de ler e de manter. Para saber como enviar o que você escreveu, veja [Enviando Mudanças](./enviando-mudancas.md).

## Escrita

* **Comece pelo que a pessoa quer fazer.** Explique o objetivo da página nas primeiras linhas.
* **Um assunto por página.** Se ela ficou longa demais, divida em duas.
* **Frases curtas e diretas.** Prefira "Rode o comando" a "O comando deve ser rodado".
* **Explique as siglas** na primeira vez que aparecerem, como *Software In The Loop* (SITL).
* **Termos em inglês em itálico**, quando não houver tradução comum: *stack*, *setpoint*.

## Comandos e código

* Use caixa de código para tudo que a pessoa vai copiar.
* Indique a linguagem, como `python` ou `bash`, e o nome do arquivo quando houver.
* Teste os comandos antes de publicar, de preferência em um ambiente limpo.
* Não inclua senhas, chaves ou endereços internos da rede.

:::tip[Mostre o resultado esperado]
Depois de um comando importante, diga o que deve aparecer na tela. Assim a pessoa sabe se deu certo antes de seguir.
:::

## Avisos

Use as [caixas de aviso](./sintaxe-markdown.md#caixas-de-aviso) com moderação. Se tudo estiver destacado, nada chama a atenção.

Reserve `danger` para o que pode causar acidente ou dano, e coloque o aviso **antes** do passo perigoso:

:::danger[Exemplo]
Retire as hélices antes de testar os motores na bancada.
:::

## Imagens

* **Nome:** diga o que ela mostra, como `esquema-motores.png`.
* **Tamanho:** reduza as muito grandes. Cerca de 1200 px de largura costuma bastar.
* **Descrição:** preencha o texto entre colchetes de cada imagem.
* **Nos dois temas:** confira se a imagem aparece bem no claro e no escuro, principalmente se tiver fundo transparente.

## Links

* Para outras páginas da documentação, aponte para o arquivo `.md`, e não para o endereço do site. Assim um link quebrado é detectado no `npm run build`.
* Use um texto que diga aonde o link leva. Prefira "veja a [Sintaxe Markdown](./sintaxe-markdown.md)" a "clique aqui".

## Padrões de nomes

Cada tipo de nome segue um formato. Em todos eles, não use acentos nem espaços.

| Formato            | Exemplo             | Como é                                              |
| ------------------ | ------------------- | --------------------------------------------------- |
| `kebab-case`       | `primeiros-passos`  | Minúsculas, com hífen entre as palavras             |
| `camelCase`        | `comoContribuir`    | Sem separador, a primeira palavra em minúscula      |
| `PascalCase`       | `ItemDoMenu`        | Sem separador, todas as palavras com inicial maiúscula |
| `snake_case`       | `flight_limits`     | Minúsculas, com *underline* entre as palavras       |
| `UPPER_SNAKE_CASE` | `REPLAN_LATENCY`    | Maiúsculas, com *underline* entre as palavras       |

### Nesta documentação

| O que                              | Formato      | Exemplo                 |
| ---------------------------------- | ------------ | ----------------------- |
| Páginas e pastas em `docs/`        | `kebab-case` | `primeiros-passos.md`   |
| Imagens                            | `kebab-case` | `esquema-motores.png`   |
| [*Branches*](./enviando-mudancas.md#criando-uma-branch), depois do tipo         | `kebab-case` | `feat/pagina-calibracao` |
| Arquivos e variáveis em `menu/`    | `camelCase`  | `comoContribuir.ts`     |
| Tipos do TypeScript                | `PascalCase` | `ItemDoMenu`            |

O nome de uma página vira o endereço dela no site, por isso usa hífen: `/como-contribuir/primeiros-passos`.

### No código do Harpia

Ao citar ou mostrar código, escreva os nomes exatamente como estão no [repositório do Harpia](https://github.com/PedrohvFreitas/harpia-2.0):

| O que                                     | Formato            | Exemplo                  |
| ----------------------------------------- | ------------------ | ------------------------ |
| Pacotes ROS 2                             | `snake_case`       | `harpia_flight`          |
| Arquivos `.py`, `.cpp`, `.hpp` e `.yaml`  | `snake_case`       | `command_queue.cpp`      |
| Parâmetros                                | `snake_case`       | `max_acceleration`       |
| Funções em Python                         | `snake_case`       | `fly_waypoints`          |
| Funções em C++                            | `camelCase`        | `acquireControl`         |
| Classes, em Python e C++                  | `PascalCase`       | `TrajectoryPlanner`      |
| Mensagens e ações                         | `PascalCase`       | `FollowWaypoints.action` |
| Constantes em Python                      | `UPPER_SNAKE_CASE` | `REPLAN_LATENCY`         |
