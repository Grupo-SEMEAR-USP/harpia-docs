# Preparação do Ambiente

Ao final desta página, você terá o contêiner do grupo aberto no seu computador. As receitas das imagens ficam no repositório [nra-docker](https://github.com/Grupo-SEMEAR-USP/nra-docker), com uma *branch* para cada imagem:

| Imagem          | *Branch*       | O que tem                                                                             |
| --------------- | -------------- | ------------------------------------------------------------------------------------- |
| **Base**        | `base`         | ROS 2 Jazzy, Gazebo Harmonic, PX4 1.16.2, OpenCV e ferramentas. Igual em toda competição |
| **Competição**  | `eletroquad27` | A base mais o que é só daquela competição, como YASMIN, PyTorch e YOLO                |

Você só mexe com a imagem da competição. A base é baixada pronta do [Docker Hub](https://hub.docker.com/r/joaovareis/nra-base), então ninguém precisa compilar a PX4.

## Pré-requisitos

* **Linux de 64 bits.** No Ubuntu, a partir do 20.04.
* **Espaço em disco:** 20 GB livres, ou 30 GB com placa NVIDIA.
* **Acesso à organização [Grupo-SEMEAR-USP](https://github.com/Grupo-SEMEAR-USP)** no GitHub, com uma [chave SSH](../ferramentas/git.md#chave-ssh) configurada. O repositório com o código da competição é restrito.

## 1. Instalar o Docker

No Ubuntu e no Pop!_OS:

```bash
sudo apt update
sudo apt install git docker.io docker-compose-v2 docker-buildx x11-xserver-utils
```

Em outras distribuições, siga o [guia do Docker Engine](https://docs.docker.com/engine/install/) e instale também o `git` e o `xhost`.

:::warning[Use o Docker Engine]
O Docker Desktop e o Docker instalado pelo *snap* não servem para este ambiente.
:::

Libere o uso sem `sudo` e **reinicie o computador**:

```bash
sudo usermod -aG docker $USER
```

## 2. Escolher a placa de vídeo

Se não souber qual é a sua, rode `lspci | grep -iE "vga|3d"`. Neste exemplo, o computador tem vídeo integrado Intel e uma placa NVIDIA:

![Saída do lspci com uma placa Intel e uma NVIDIA](/img/primeiros-passos/placa-de-video.png)

| Seu computador                                            | Nome para usar |
| --------------------------------------------------------- | -------------- |
| Só vídeo integrado (Intel ou AMD), ou placa Radeon        | `intel-amd`    |
| Placa NVIDIA, da GTX 1650 em diante                       | `nvidia`       |

**Para `intel-amd`**, não há nada a instalar.

**Para `nvidia`:**

1. Rode `nvidia-smi`. A versão do *driver* precisa ser 580 ou maior. Se for menor ou der erro, instale um *driver* mais novo pela sua distribuição. A versão aparece na primeira linha da tabela, depois de `NVIDIA-SMI`:

   ![Saída do nvidia-smi com a versão do driver na primeira linha](/img/primeiros-passos/nvidia-smi.png)

2. Instale o [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html), **inclusive a parte "Configuring Docker"**.

:::tip[A NVIDIA deu trabalho?]
Se o computador também tiver vídeo integrado, use `intel-amd`. A simulação funciona, mas o YOLO fica mais lento e as câmeras simuladas entregam menos imagens por segundo.
:::

## 3. Baixar e abrir

```bash
git clone -b eletroquad27 https://github.com/Grupo-SEMEAR-USP/nra-docker.git eletroquad27
cd eletroquad27
git clone git@github.com:Grupo-SEMEAR-USP/Eletroquad_2027.git colcon_ws/src
echo PLACA=nvidia > .env        # ou PLACA=intel-amd
./run.sh
```

O arquivo `.env` guarda a sua placa e só precisa ser criado uma vez.

A primeira execução demora: são cerca de 6,4 GB de *download* com `nvidia` ou 3,5 GB com `intel-amd`. Depois disso, o contêiner abre em segundos.

Deu certo se o terminal passou a mostrar o usuário `user` e a pasta `~/colcon_ws`:

![Terminal dentro do contêiner depois do run.sh](/img/primeiros-passos/conteiner-aberto.png)

Siga para a [Primeira Simulação](./primeira-simulacao.md).

## Uso no dia a dia

| Para...                                  | Faça                                                          |
| ---------------------------------------- | ------------------------------------------------------------- |
| Abrir um terminal no contêiner           | `./run.sh`. Rode de novo para abrir outro                     |
| Desligar o contêiner                     | `docker compose down`                                         |
| Trocar de placa de vídeo                 | Desligue, mude o `.env` e rode `./run.sh`                     |
| Instalar um programa                     | Acrescente-o no `Dockerfile` e rode `./run.sh --build`        |
| Atualizar depois que o `Dockerfile` mudou | `git pull` e `./run.sh --build`                              |
| Usar a Pixhawk pelo USB                  | Conecte-a **antes** de ligar o contêiner                      |
| Conversar com outro computador pelo ROS  | `export ROS_AUTOMATIC_DISCOVERY_RANGE=SUBNET`                 |

:::warning[O que se perde]
Só a pasta `colcon_ws` fica no seu computador. O que você instalar à mão ou salvar em outra pasta do contêiner some quando ele é recriado, o que acontece depois de um `docker compose down` ou de uma mudança na imagem.
:::

## Editor de código

O código fica no seu computador, em `colcon_ws/src`, então **qualquer editor funciona**. Para mudanças rápidas, o contêiner tem `nano` e `vim`.

Fora do contêiner, porém, o editor não conhece o ROS: não completa o código e marca `import rclpy` como erro. Para resolver isso no **VS Code**:

1. Instale a extensão **Dev Containers**.
2. Com o contêiner ligado, aperte `F1` e escolha **Dev Containers: Attach to Running Container**. Se aparecer um aviso sobre confiar no contêiner, clique em **Got It**. Depois, escolha o contêiner `eletroquad27` na lista.

   ![Comando Attach to Running Container no VS Code](/img/primeiros-passos/vscode-attach.png)

3. Na janela nova, abra a pasta `/home/user/colcon_ws` e instale nela as extensões de Python e C/C++. Isso só é preciso na primeira vez.

Para o Neovim, veja [a página dele](../ferramentas/nvim.md).

## Problemas comuns

| O que aparece                                                          | O que fazer                                                                                             |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `permission denied` ao falar com o Docker                              | Faltou o `usermod` do passo 1, ou reiniciar o computador                                                |
| `Permission denied (publickey)` ou `Repository not found` no `git clone` | Falta entrar na organização ou configurar a [chave SSH](../ferramentas/git.md#chave-ssh)              |
| `Permission denied` ao compilar em `colcon_ws`                         | A pasta foi criada pelo Docker. Fora do contêiner, rode `sudo chown -R $USER colcon_ws`                 |
| `could not select device driver "nvidia"`                              | Falta o NVIDIA Container Toolkit ou a parte "Configuring Docker"                                        |
| `torch.cuda.is_available()` retorna `False`                            | Atualize o *driver* da NVIDIA para o 580 ou mais novo                                                   |
| O `pip` reclama da versão do `numpy` ou do `opencv`                    | É proposital: outras versões quebram o `cv_bridge`                                                      |

### Disco cheio

O Docker guarda sobras a cada `./run.sh --build`. Veja quanto ele ocupa com `docker system df` e limpe:

```bash
docker image prune        # versões antigas das imagens
docker builder prune -a   # cache de build
```

Esses comandos não apagam as imagens em uso nem o seu código. O próximo `./run.sh --build` demora mais, porque baixa tudo de novo.

:::danger[Não use `docker system prune -a --volumes`]
Ele apaga também as imagens prontas e pode apagar volumes.
:::

<details>
<summary>O espaço não voltou? (CachyOS, Arch e outros com Snapper)</summary>

Os *snapshots* do sistema ainda guardam os arquivos apagados. Remova os antigos:

```bash
sudo snapper -c root list                  # veja os números
sudo snapper -c root delete --sync 10-25   # troque pelo intervalo que quer apagar
df -h /                                    # confira o espaço
```

Apagar um *snapshot* remove a chance de voltar o sistema para aquele ponto. Mantenha os mais recentes.

</details>
