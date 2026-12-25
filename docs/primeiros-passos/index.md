# Primeiros Passos

Do computador sem nada instalado até um drone voando na simulação:

1. **[Preparação do Ambiente](./preparacao-do-ambiente.md):** instale o Docker, escolha a placa de vídeo e abra o contêiner do grupo.
2. **[Primeira Simulação](./primeira-simulacao.md):** compile o código, abra o Gazebo e veja o drone decolar e pousar.

:::info[Por que Docker?]
O ROS 2, o Gazebo e a PX4 já vêm instalados e compilados em uma imagem Docker, nas versões que funcionam juntas. Assim, todos usam o mesmo ambiente, qualquer que seja a distribuição Linux do computador.

A exceção é o drone real: na Jetson, tudo é [instalado direto no sistema](../hardware-real/instalacao-na-jetson.md).
:::
