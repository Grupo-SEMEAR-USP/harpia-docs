# Bash

O Bash é o programa que interpreta os comandos do terminal, inclusive dentro do contêiner. Esta página reúne os mais usados no projeto.

## Pastas e arquivos

| Comando                        | O que faz                                                  |
| ------------------------------ | ---------------------------------------------------------- |
| `pwd`                          | Mostra a pasta atual                                       |
| `ls` e `ll`                    | Lista os arquivos. `ll` mostra também os ocultos e detalhes |
| `cd pasta`, `cd ..` e `cd -`   | Entra na pasta, sobe um nível ou volta para a anterior     |
| `mkdir -p a/b`                 | Cria as pastas que faltarem                                |
| `cp -r origem destino`         | Copia uma pasta                                            |
| `mv origem destino`            | Move ou renomeia                                           |
| `less arquivo`                 | Lê um arquivo. `q` sai                                     |
| `cat arquivo`                  | Imprime no terminal o arquivo a partir do topo             |
| `tail arquivo`                 | Imprime no terminal o arquivo a partir do fim              |
| `tree -L 2`                    | Mostra as pastas em árvore, com dois níveis                |
| `rg "texto"`                   | Busca um texto em todos os arquivos da pasta               |

:::danger[`rm` não tem lixeira]
O `rm` apaga na hora, sem volta. Confira o caminho antes, principalmente com `rm -r`.
:::

## Atalhos

| Atalho      | O que faz                                                 |
| ----------- | --------------------------------------------------------- |
| `Tab`       | Completa o comando ou o nome do arquivo                   |
| `↑`         | Traz o comando anterior                                   |
| `Ctrl+R`    | Busca nos comandos já usados                              |
| `Ctrl+C`    | Interrompe o que está rodando                             |
| `Ctrl+L`    | Limpa a tela                                              |

No terminal, copiar e colar costumam ser `Ctrl+Shift+C` e `Ctrl+Shift+V`.

