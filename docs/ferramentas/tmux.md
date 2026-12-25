# tmux

O [tmux](https://github.com/tmux/tmux/wiki) divide um terminal em vários. Ele é útil na simulação, que costuma ocupar um terminal para o Gazebo, outro para os comandos e outro para ver os tópicos.

O que roda nele também continua vivo se a janela do terminal fechar, sendo especialmente vital em cenários de testes com o drone, onde a conexão via SSH com o computador de bordo pode ser instável, evitando que o terminal seja perdido. 

## Primeiros comandos

Dentro do contêiner:

```bash
tmux new -s sim       # cria a sessão "sim"
tmux ls               # lista as sessões abertas
tmux attach -t sim    # volta para a sessão "sim"
```

Para sair sem fechar nada, aperte `Ctrl+B`, solte e aperte `d`.

## Atalhos

Todo atalho começa com `Ctrl+B`. Aperte, **solte** e só então aperte a tecla seguinte.

| Depois de `Ctrl+B` | O que faz                                                        |
| ------------------ | ---------------------------------------------------------------- |
| `%`                | Divide o painel em esquerda e direita                            |
| `"`                | Divide o painel em cima e embaixo                                |
| Setas              | Muda de painel                                                   |
| `z`                | Põe o painel em tela cheia, ou volta ao normal                   |
| `x`                | Fecha o painel                                                   |
| `c`                | Cria uma janela                                                  |
| `n` e `p`          | Vai para a próxima janela ou para a anterior                     |
| `0` a `9`          | Vai para a janela com esse número                                |
| `,`                | Renomeia a janela                                                |
| `[`                | Permite rolar o texto com as setas e o `Page Up`. `q` sai        |
| `d`                | Sai e deixa tudo rodando                                         |
| `?`                | Lista todos os atalhos                                           |

## Uso do mouse

Para clicar nos painéis e rolar com o mouse, rode dentro do tmux:

```bash
tmux set -g mouse on
```

Vale até o tmux ser fechado. Com o mouse ligado, segure `Shift` para selecionar texto como de costume, na maioria dos terminais.

## Painéis prontos

O [tmuxinator](https://github.com/tmuxinator/tmuxinator), que também vem no contêiner, abre de uma vez todos os painéis de um arquivo. Sua utilização é bastante conveniente quando precisamos simultâneamente, por exemplo, inciar o voo (simulação ou real), disparar algum gatilho (como um serviço no ROS para iniciar a fase) e monitorar algum tópico, permitindo que todas as janelas sejam abertas sem a necessídade de abrir outros terminais locais e ter que digitar `ssh jetston@jetston.local` ou `docker exec -it <container> bash`.

Um exemplo de sintaxe é:
```yaml title="~/colcon_ws/.tmuxinator.yml"
name: sim
root: ~/colcon_ws

windows:
  - simulacao:
      layout: even-horizontal
      panes:
        - ros2 launch harpia_sitl demo.launch.py
        - ros2 topic list
  - codigo: cd src
```
Salve o arquivo em `colcon_ws`, para ele não se perder quando o contêiner for recriado:

Para abrir:

```bash
cd ~/colcon_ws
tmuxinator local
```

São duas janelas: `simulacao`, com dois painéis, e `codigo`, já na pasta do código. Para fechar tudo, rode `tmux kill-session -t sim`.
