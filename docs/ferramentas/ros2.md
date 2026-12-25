# ROS 2, Gazebo e PX4 CLI

Esta página traz alguns comandos úteis para *debugging* dentro do contêiner. Todos os comandos a seguir apenas funcionam com a simulação em execução.

## Compilação

Sempre na pasta `~/colcon_ws`:

```bash
colcon build --symlink-install                              # compila tudo
colcon build --symlink-install --packages-select harpia_sitl   # só um pacote
source install/setup.bash                                   # carrega pacotes novos neste terminal
```

Com `--symlink-install`, mudanças em arquivos Python que já estavam instalados valem sem compilar de novo. Arquivos novos e código em C++ precisam de outro `colcon build`.

:::tip[Erro estranho ao compilar?]
Apague os arquivos gerados e compile do zero. O seu código, em `src`, não é afetado:

```bash
cd ~/colcon_ws
rm -r build install log
colcon build --symlink-install
```
:::

## ROS 2

| Comando | O que faz |
|---|---|
| `ros2 topic list` | Lista os tópicos |
| `ros2 topic echo /topico` | Mostra as mensagens. Com `--once`, só a primeira. Com `--no-arr`, esconde listas grandes (imagem, nuvem de pontos) |
| `ros2 topic hz /topico` | Mede quantas mensagens chegam por segundo |
| `ros2 topic info -v /topico` | Mostra o tipo, quem publica e quem recebe |
| `ros2 interface show pacote/msg/Tipo` | Mostra os campos de uma mensagem |
| `ros2 node list` | Lista os nós que estão rodando |
| `ros2 service list` e `ros2 action list` | Lista os serviços ou as ações |
| `ros2 param list` | Lista os parâmetros de cada nó |
| `ros2 run rqt_graph rqt_graph` | Desenha os nós e as ligações entre eles |
| `ros2 run rqt_image_view rqt_image_view` | Abre uma janela para ver tópicos de imagem |

Os tópicos que vêm da PX4 começam com `/fmu/out`. Alguns terminam em `_v1` (como `/fmu/out/vehicle_status_v1`) e isso muda com a versão da PX4: confira o nome no `ros2 topic list`.

## Gazebo

| Comando | O que faz |
|---|---|
| `gz topic -l` | Lista os tópicos **do Gazebo** |
| `gz topic -i -t /topico` | Mostra quem publica e quem recebe |
| `gz topic -e -n 1 -t /topico` | Mostra uma mensagem |

Os nomes são longos. Filtre a lista e copie o que precisa:
```bash
gz topic -l | grep -iE "scan|lidar|cam"
```

### O sensor não chega na PX4?
Rode `gz topic -i -t /topico`:

| O que aparece | O que significa |
|---|---|
| `Publishers` e `Subscribers` | A ligação está certa |
| `No publishers`, mas com `Subscribers` | A PX4 está esperando, mas ninguém envia: o sensor não está no modelo do drone, ou está com outro nome |
| `Publishers`, mas `No subscribers` | O sensor funciona, mas a PX4 está desligada ou espera outro nome de tópico |

:::info[Tópicos fantasmas]
Aparecer no `gz topic -l` **não prova** que o sensor existe: o tópico entra na lista só porque a PX4 está esperando por ele. O `harpia_base`, por exemplo, não tem rangefinder, mas o tópico aparece.
:::

## PX4

Entre primeiro nesta pasta:
```bash
cd ~/PX4-Autopilot/build/px4_sitl_default/bin
```

| Comando | O que faz |
|---|---|
| `./px4-listener distance_sensor -n 1` | Mostra uma mensagem de um tópico interno. `never published` quer dizer que o dado não chegou |
| `./px4-uorb top -1` | Lista os tópicos internos ativos e a frequência de cada um |
| `./px4-commander check` | Diz se o drone está pronto para armar |
| `./px4-uxrce_dds_client status` | Diz se a PX4 está conectada ao ROS 2 (`Running, connected`) |
| `./px4-param show NOME` | Mostra um parâmetro |
| `./px4-param set NOME valor` | Muda um parâmetro na hora |
| `./px4-param show -c` | Mostra só os parâmetros que saíram do padrão |

### Rangefinder
```bash
./px4-listener distance_sensor -n 1                             # a medida chegou?
./px4-listener vehicle_local_position -n 1 | grep dist_bottom   # a PX4 está usando?
./px4-param show EKF2_RNG_CTRL                                  # 0 = rangefinder desligado
```
Se estiver em uso, aparece `dist_bottom_valid: True`. No chão, `current_distance: inf` é normal: o sensor simulado só mede a partir de 0,2 m.

### Voltar os parâmetros ao padrão
O `px4-param set` **fica salvo** e vale mais que o arquivo do drone (`67001_gz_harpia`), mesmo depois de reiniciar a simulação. Se você mudou o arquivo e nada aconteceu, pode ser isso.

Para apagar os valores salvos, desligue a simulação, rode o comando abaixo e ligue de novo:
```bash
rm ~/PX4-Autopilot/build/px4_sitl_default/rootfs/parameters*.bson
```
### Tópicos da PX4

Os que começam com `/fmu/out/` saem da PX4, e os que começam com `/fmu/in/` são comandos para ela. Por exemplo, com a simulação aberta:

```bash
ros2 topic echo /fmu/out/vehicle_status --once
ros2 topic echo /fmu/out/vehicle_local_position --once
```
:::tip[Tópicos terminados em `_v1`]
Em algumas versões da PX4, pode haver ao final do nome do tópico o apêndice `_v1`. Esta é a versão da mensagem e **muda conforme a versão da PX4**. Se um tópico não responder, confira o nome com `ros2 topic list`.
:::
