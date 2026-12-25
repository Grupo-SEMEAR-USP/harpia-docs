# Instalação na Jetson

Na Jetson não há Docker: tudo é instalado direto no sistema. Por isso, as versões precisam ser mantidas iguais às da [imagem usada na simulação](../primeiros-passos/preparacao-do-ambiente.md).

:::warning[Roteiro ainda não testado na placa]
Os comandos vêm da receita da imagem Docker e dos guias oficiais, mas a sequência completa ainda não foi executada na Jetson. Ao segui-la, corrija aqui o que for diferente.
:::

## Versões

| Programa                      | Versão            | Por que não mudar                                               |
| ----------------------------- | ----------------- | --------------------------------------------------------------- |
| Ubuntu                        | 24.04             | É a versão para a qual o ROS 2 Jazzy é distribuído              |
| ROS 2                         | Jazzy             | Igual à simulação                                               |
| PX4, na Pixhawk               | 1.16.2            | Igual à simulação                                               |
| `px4_msgs`                    | 1.16.2            | Precisa ser a mesma versão da PX4                               |
| Micro XRCE-DDS Agent          | 2.4.3             | A PX4 não funciona com a série 3                                |
| NumPy e OpenCV                | menor que 2 e 4.11.0.86 | Versões mais novas quebram o `cv_bridge`                  |

## 1. Sistema

Grave o JetPack **7.2 ou mais novo**, que traz o Ubuntu 24.04. O JetPack 5 vem com o Ubuntu 20.04 e não serve.

Siga o [guia da Jetson Orin Nano](https://docs.nvidia.com/jetson/orin-nano-devkit/user-guide/latest/index.html), da NVIDIA. No JetPack 7.2, a gravação é feita por um *pendrive*, e não por uma imagem de cartão SD.

:::danger[A gravação apaga o disco]
Copie antes tudo o que precisar da Jetson.
:::

Depois, confira se aparece `24.04`:

```bash
lsb_release -r
```

## 2. ROS 2

Siga o [guia de instalação do ROS 2 Jazzy](https://docs.ros.org/en/jazzy/Installation/Ubuntu-Install-Debs.html) até a parte que adiciona o repositório. Depois:

```bash
sudo apt update
sudo apt install ros-jazzy-ros-base ros-dev-tools ros-jazzy-cv-bridge python3-pip
```

O `ros-base` não tem interface gráfica, que não é necessária no drone.

Para a EletroQuad 2027, instale também o YASMIN:

```bash
sudo apt install ros-jazzy-yasmin ros-jazzy-yasmin-ros
```

## 3. OpenCV

O arquivo de travas impede que outro `pip install` troque as versões:

```bash
sudo tee /etc/pip-travas.txt > /dev/null <<'EOF'
numpy<2
opencv-python==4.11.0.86
opencv-python-headless==4.11.0.86
opencv-contrib-python==4.11.0.86
EOF

echo 'export PIP_CONSTRAINT=/etc/pip-travas.txt PIP_BREAK_SYSTEM_PACKAGES=1' >> ~/.bashrc
source ~/.bashrc
pip install opencv-python
```

TODO - Instalação do PyTorch e do YOLO com a GPU da Jetson

## 4. Mensagens da PX4

```bash
git clone --depth 1 -b v1.16.2 https://github.com/PX4/px4_msgs.git ~/px4_ws/src/px4_msgs
source /opt/ros/jazzy/setup.bash
cd ~/px4_ws
MAKEFLAGS=-j4 colcon build
```

Essa etapa demora. Se faltar memória, use `-j2`.

## 5. Ponte entre a PX4 e o ROS 2

O Micro XRCE-DDS Agent roda na Jetson e transforma as mensagens da Pixhawk em tópicos do ROS 2:

```bash
git clone --depth 1 -b v2.4.3 https://github.com/eProsima/Micro-XRCE-DDS-Agent.git /tmp/xrce
cmake -S /tmp/xrce -B /tmp/xrce/build
cmake --build /tmp/xrce/build -j4
sudo cmake --install /tmp/xrce/build
sudo ldconfig
```

## 6. Terminal

Para todo terminal já abrir com o ROS 2 e as mensagens carregados:

```bash
echo 'source /opt/ros/jazzy/setup.bash' >> ~/.bashrc
echo 'source ~/px4_ws/install/setup.bash' >> ~/.bashrc
echo '[ -f ~/colcon_ws/install/setup.bash ] && source ~/colcon_ws/install/setup.bash' >> ~/.bashrc
source ~/.bashrc
```

## 7. Ligação com a Pixhawk

A Pixhawk 6X aceita duas ligações com a Jetson:

| Ligação               | Quando usar                                                                                                       |
| --------------------- | ----------------------------------------------------------------------------------------------------------------- |
| **Ethernet**          | É a recomendada pela PX4. Veja o [guia de Ethernet](https://docs.px4.io/v1.16/en/advanced_config/ethernet_setup)  |
| **Serial (`TELEM2`)** | Mais simples. Veja o [guia de ligação](https://docs.px4.io/v1.16/en/companion_computer/pixhawk_companion)         |

TODO - Ligação usada no drone, com os pinos e a porta

:::warning[Confira a tensão da porta serial]
As portas da Pixhawk usam 3,3 V. Uma porta de 1,8 V no computador de bordo pode queimar sem um conversor de nível.
:::

## 8. Teste

Com a ponte rodando, abra outro terminal:

```bash
ros2 topic list
ros2 topic echo /fmu/out/vehicle_status_v1 --once
```

Se aparecerem os tópicos `/fmu/` e uma mensagem, a comunicação funciona. Se não aparecerem, confira nesta ordem: a porta e a velocidade no comando, os três parâmetros e os fios de transmissão e recepção, que são cruzados.

## 9. Harpia

TODO - Instalação do Harpia na Jetson

## Próximo passo

Siga para as [Preparações](./preparacoes.md) antes de voar.
