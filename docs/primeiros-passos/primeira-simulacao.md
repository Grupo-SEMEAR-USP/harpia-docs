# Primeira Simulação

Nesta página, você compila o código e faz um voo de demonstração no Gazebo. É a forma mais rápida de confirmar que o ambiente está funcionando.

Antes, abra o contêiner com `./run.sh`, como em [Preparação do Ambiente](./preparacao-do-ambiente.md).

## 1. Compilar

Dentro do contêiner, na pasta `~/colcon_ws`:

```bash
colcon build --symlink-install
source ~/.bashrc
```

No fim da compilação, aparece `Summary` com o número de pacotes prontos:

![Compilação terminada com dois pacotes](/img/primeiros-passos/compilacao.png)

O `source` só é necessário na primeira vez. Os próximos terminais já abrem prontos.

## 2. Abrir a simulação

```bash
ros2 launch harpia_sitl demo.launch.py
```

O Gazebo abre com o drone no chão. A PX4 inicia alguns segundos depois.

![Gazebo aberto com o drone no chão](/img/primeiros-passos/gazebo-drone-no-chao.png)

Se o drone parecer pequeno, aproxime a câmera com a roda do *mouse*.

## 3. Voar

Abra outro terminal com `./run.sh` e rode:

```bash
ros2 service call /demo/trigger std_srvs/srv/Trigger
```

O drone decola, faz círculos e pousa. Se ele fez isso, **está tudo certo com o ambiente**.

![Drone voando no Gazebo](/img/primeiros-passos/gazebo-drone-voando.png)

A resposta traz `success=True` quando o voo foi aceito. Se vier `success=False`, o campo `message` diz o motivo. Logo depois de abrir a simulação, costuma bastar esperar alguns segundos e tentar de novo.

![Resposta do serviço com success igual a True](/img/primeiros-passos/voo-aceito.png)

Para fechar tudo, aperte `Ctrl+C` no terminal da simulação.

## Cenário da competição

A fase 1 da EletroQuad 2027 abre com:

```bash
ros2 launch eletroquad_2027 sim.launch.py phase:=1
```

As câmeras do drone aparecem nos tópicos `/cam_0/image_raw` e `/cam_1/image_raw`. Para ver as imagens, em outro terminal:

```bash
ros2 run rqt_image_view rqt_image_view
```

A janela abre sem imagem. Escolha a câmera na lista do canto superior esquerdo:

![Lista de câmeras no rqt_image_view](/img/primeiros-passos/cameras-escolher.png)

![Imagem da câmera cam_0 no rqt_image_view](/img/primeiros-passos/cameras-imagem.png)

## Voo com o Harpia

TODO - Como iniciar o Harpia na simulação e fazer o primeiro voo com ele

## Problemas comuns

| O que acontece                                 | O que fazer                                                                                          |
| ---------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `Package 'harpia_sitl' not found`              | Compile e rode `source ~/.bashrc`                                                                    |
| O drone não decola em um mundo novo do Gazebo  | No *plugin* do magnetômetro do mundo, use `<use_earth_frame_ned>false</use_earth_frame_ned>`          |
| O drone não recebe comandos                    | Confira se `ros2 topic list` mostra tópicos que começam com `/fmu/`. Se não mostrar, reabra a simulação |

## Próximo passo

Veja os [comandos de ROS 2](../ferramentas/bash.md#ros-2) para inspecionar o que está rodando e o [tmux](../ferramentas/tmux.md) para organizar vários terminais.
