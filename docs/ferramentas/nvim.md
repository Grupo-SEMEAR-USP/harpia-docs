# Neovim

O [Neovim](https://neovim.io/) é um editor de código que roda no terminal. Ele não vem na imagem do grupo, porque cada pessoa usa o editor que preferir. Esta página mostra como acrescentá-lo só no seu computador e lista os atalhos mais usados.

:::info[Vale a pena?]
A curva de aprendizado do Neovim não é amigável e depende da memorização de atalhos. Além disso, possui uma interface "*bare*" que depende da instalação de plugins e configuração do editor para ter funcionalidades similares às do VS Code e alternativas.
:::

## Instalação no contêiner

A ideia é criar uma imagem pessoal, que parte da imagem da competição e acrescenta o Neovim. Os dois arquivos abaixo ficam na pasta `eletroquad27` e já são ignorados pelo Git.

**1. Abra a imagem da competição ao menos uma vez**, como em [Preparação do Ambiente](../primeiros-passos/preparacao-do-ambiente.md). A sua imagem é montada em cima dela.

**2. Crie a receita:**

```dockerfile title="Dockerfile.nvim"
FROM eletroquad27-nvidia

RUN curl -fsSL https://github.com/neovim/neovim/releases/download/v0.13.0/nvim-linux-x86_64.tar.gz \
        | sudo tar -xz -C /usr/local --strip-components=1 \
 && curl -fsSL https://nodejs.org/dist/v22.24.0/node-v22.24.0-linux-x64.tar.gz \
        | sudo tar -xz -C /usr/local --strip-components=1 \
 && sudo npm install -g tree-sitter-cli@0.27.3 \
 && mkdir -p ~/.config/nvim ~/.local/share/nvim
```

O Node.js e o `tree-sitter` são usados por *plugins* de autocompletar e de cores.

**3. Crie a opção `nvim`:**

```yaml title="docker-compose.override.yml"
services:
  nvim:
    extends:
      file: docker-compose.yml
      service: nvidia
    build:
      dockerfile: Dockerfile.nvim
    volumes:
      - ~/.config/nvim:/home/user/.config/nvim
      - nvim:/home/user/.local/share/nvim

volumes:
  nvim:
```

Assim, a configuração vem do seu computador, e os *plugins* continuam instalados quando o contêiner é recriado.

:::warning[`.config`]
O contêiner usa a pasta `~/.config/nvim` do **seu computador**. Você não precisa ter o Neovim instalado nele, mas, se a pasta estiver vazia, o editor abre sem *plugins* e sem os atalhos personalizados. Não há uma configuração oficial do NRA, mas [aqui está uma utilizada por um de nossos membros](https://github.com/joaovareis/config-nvim.git).
:::

**4. Troque a placa no `.env` e abra:**

O `.env` diz ao `run.sh` qual opção abrir. Antes ele indicava a sua placa de vídeo; agora vai indicar a opção `nvim`, que acabamos de criar.

```bash
mkdir -p ~/.config/nvim
docker compose down
echo PLACA=nvim > .env
./run.sh --build
```

:::note[Sem placa NVIDIA?]
Troque `eletroquad27-nvidia` por `eletroquad27-intel-amd` na receita e `service: nvidia` por `service: intel-amd` no outro arquivo.
:::

Quando o `Dockerfile` da competição mudar, atualize as duas imagens (com `intel-amd` no lugar de `nvidia`, se for o seu caso):

```bash
USER_UID=$(id -u) USER_GID=$(id -g) docker compose build nvidia
./run.sh --build
```

## Como funciona o Neovim?

O Neovim se diferencia de editores como o nano e o VS Code pela presença de **modos**: a mesma tecla faz coisas diferentes dependendo do modo em que você está.

Quando um arquivo é aberto (`nvim documento.extensao`), o Neovim começa no modo **normal**. Nele as teclas não escrevem texto, elas são comandos: servem para andar pelo arquivo, copiar, colar, apagar e desfazer.

| Modo     | Para que serve                         | Como entrar            |
| -------- | -------------------------------------- | ---------------------- |
| Normal   | Andar pelo arquivo e executar comandos | `Esc`                  |
| Inserção | Escrever texto                         | `i`                    |
| Visual   | Selecionar texto                       | `v` ou `V`             |
| Comando  | Salvar, sair, substituir               | `:` (termine com `Enter`) |

O uso mais comum é este:

1. Abra o arquivo com `nvim documento.extensao`.
2. Vá até o trecho que quer mudar, com as setas ou com `h`, `j`, `k` e `l`.
3. Aperte `i` e escreva.
4. Aperte `Esc` para voltar ao modo normal.
5. Digite `:wq` e aperte `Enter` para salvar e sair.

Se não souber em que modo está, aperte `Esc`: você volta para o modo normal.

### Comandos que se combinam

No modo normal, muitos comandos são uma **ação** seguida de um **alcance**. Por isso não é preciso decorar todos.

| Comando | Ação         | Alcance                    |
| ------- | ------------ | -------------------------- |
| `dw`    | `d` (apagar) | até a próxima palavra      |
| `d$`    | `d` (apagar) | até o fim da linha         |
| `y$`    | `y` (copiar) | até o fim da linha         |
| `ciw`   | `c` (trocar) | a palavra sob o cursor     |

Repetir a letra aplica a ação à linha inteira: `dd` apaga a linha e `yy` copia. Um número antes repete o comando: `3dd` apaga três linhas.

## Tutorial do Neovim

O Neovim já vem com um tutorial interativo, em inglês. Você aprende editando o próprio texto da lição.

1. Abra o Neovim com `nvim`.
2. Digite `:Tutor` e aperte `Enter`.
3. Desça com `j` e faça os exercícios na ordem.

Como usar:

- Linhas com `✗` à esquerda precisam ser corrigidas. Quando você acerta, o sinal vira `✓`.
- Pode errar à vontade, porque nada do que você muda é salvo. Para desfazer, aperte `Esc` e depois `u`.
- `Enter` em cima de um link abre a ajuda sobre o assunto. Para fechá-la, use `:q`.
- Para sair do tutorial, use `:q!`.

| Lição | O que ensina                                      |
| ----- | ------------------------------------------------- |
| 1     | Mover o cursor, sair, apagar, inserir e salvar    |
| 2     | Combinar ações com movimentos e desfazer          |
| 3     | Colar, substituir e trocar texto                  |
| 4     | Buscar e substituir no arquivo                    |
| 5     | Executar comandos do terminal e salvar trechos    |
| 6     | Abrir linhas, copiar e colar, ajustar opções      |
| 7     | Usar a ajuda, completar comandos e configurar     |

Para começar, faça as lições 1 a 4 e a 6. Depois, há um segundo capítulo com recursos mais avançados: `:Tutor vim-02-beginner`.

## Atalhos básicos

Esses são alguns atalhos básicos do Neovim que devem funcionar em qualquer instalação. Os que começam com `:` ou `/` terminam com `Enter`:

| Atalho                    | O que faz                                                              |
| ------------------------- | ---------------------------------------------------------------------- |
| `:w`                      | Salva as alterações do arquivo                                         |
| `:q`                      | Fecha o arquivo aberto. Não fecha se houver alterações não salvas      |
| `:wq`                     | Salva e fecha o arquivo aberto                                         |
| `:q!`                     | Força a saída do arquivo sem salvar as alterações                      |
| `i`                       | Muda para o modo de inserir caractere                                  |
| `Esc`                     | Volta para o modo normal                                               |
| `u`                       | Desfaz a última alteração                                              |
| `Ctrl + r`                | Refaz o que foi desfeito                                               |
| `v`                       | Seleciona caractere por caractere (mova o cursor para estender)        |
| `V`                       | Seleciona linhas inteiras                                              |
| `y`                       | Copia a seleção                                                        |
| `yy`                      | Copia a linha inteira                                                  |
| `d`                       | Recorta a seleção                                                      |
| `dd`                      | Recorta a linha inteira                                                |
| `p`                       | Cola depois do cursor                                                  |
| `o`                       | Cria uma linha abaixo e entra no modo de inserção                      |
| `A`                       | Vai para o fim da linha e entra no modo de inserção                    |
| `ciw`                     | Apaga a palavra sob o cursor e entra no modo de inserção               |
| `w` / `b`                 | Vai para a próxima palavra / volta uma palavra                         |
| `0` / `$`                 | Vai para o início / fim da linha                                       |
| `gg` / `G`                | Vai para o início / fim do arquivo                                     |
| `:42`                     | Vai para a linha 42                                                    |
| `/texto`                  | Busca "texto" no arquivo                                               |
| `n` / `N`                 | Próximo resultado / resultado anterior da busca                        |
| `:%s/a/b/g`               | Troca todos os "a" por "b" no arquivo                                  |

### Múltiplos cursores

Só funcionam no Neovim 0.13 ou mais novo, que é a versão instalada acima.

| Atalho                          | O que faz                                                        |
| ------------------------------- | ---------------------------------------------------------------- |
| `V`, setas, `Q` e depois `i`    | Escreve em todas as linhas selecionadas ao mesmo tempo           |
| `zq*`, `gvc` e a palavra nova   | Troca todas as ocorrências da palavra sob o cursor               |
| `Esc` e depois `Ctrl+L`         | Remove os cursores extras                                        |

## Atalhos da configuração recomendada

Os atalhos abaixo são da configuração recomendada [acima](https://github.com/joaovareis/config-nvim.git), com *plugins* de busca, de autocompletar e de análise de código. Em um Neovim sem ela, a maioria não funciona.

### Arquivos e busca

| Atalho                    | O que faz                                                              |
| ------------------------- | ---------------------------------------------------------------------- |
| `Ctrl+P`                  | Busca um arquivo pelo nome                                             |
| `Espaço` `f` `g`          | Busca um texto no projeto                                              |
| `Espaço` `f` `b`          | Lista os arquivos abertos                                              |
| `Espaço` `f` `r`          | Lista os arquivos recentes                                             |
| `Espaço` `e`              | Abre a barra lateral. Nela, `a` cria, `r` renomeia e `d` apaga         |
| `[` `b` e `]` `b`         | Vai para o arquivo aberto anterior ou para o próximo                   |
| `Espaço` `x`              | Fecha o arquivo                                                        |
| `Ctrl+G`                  | Mostra o nome do arquivo e a posição                                   |

### Edição

| Atalho                             | O que faz                                      |
| ---------------------------------- | ---------------------------------------------- |
| `Ctrl+S`                           | Salva                                          |
| `Ctrl+/`                           | Comenta a linha ou a seleção                   |
| `Tab` e `Shift+Tab`, com seleção   | Aumenta ou diminui a indentação                |
| `Alt+↑` e `Alt+↓`                  | Move a linha                                   |
| `ysiw"`                            | Põe aspas na palavra                           |
| `cs"'`                             | Troca `"` por `'`                              |
| `ds"`                              | Tira as aspas                                  |
| `Espaço` `c` `f`                   | Formata o arquivo                              |

### Autocompletar

| Atalho                | O que faz                              |
| --------------------- | -------------------------------------- |
| `Tab` e `Shift+Tab`   | Próxima sugestão ou anterior           |
| `Enter`               | Aceita a sugestão                      |
| `Ctrl+E`              | Fecha a lista                          |

### Código

| Atalho              | O que faz                                          |
| ------------------- | -------------------------------------------------- |
| `g` `d`             | Vai para a definição. `Ctrl+O` volta               |
| `g` `r`             | Mostra onde é usado                                |
| `K`                 | Mostra a documentação                              |
| `F2`                | Renomeia em todo lugar                             |
| `Ctrl+.`            | Mostra sugestões de correção                       |
| `]` `d` e `[` `d`   | Vai para o próximo erro ou para o anterior         |
| `Espaço` `d`        | Mostra o detalhe do erro da linha                  |
| `Espaço` `f` `d`    | Lista os erros                                     |
| `Espaço` `c` `h`    | Alterna entre o `.h` e o `.cpp`                    |

:::tip[Esqueceu um atalho?]
Rode `:Telescope keymaps` para buscar entre todos eles.
:::
