# Hardware Real

O que muda quando o código sai da simulação e vai para o drone:

* **[Instalação na Jetson](./instalacao-na-jetson.md):** ROS 2, comunicação com a Pixhawk e versões que precisam ser iguais às da simulação.
* **[Preparações](./preparacoes.md):** Configuração da PX4 e verificações antes do voo.

| Parte                    | Na simulação                  | No drone                          |
| ------------------------ | ----------------------------- | --------------------------------- |
| **Código do grupo**      | Contêiner, no seu computador  | Jetson Orin Nano, sem Docker      |
| **PX4**                  | Contêiner, no seu computador  | Pixhawk 6X                        |
| **Sensores e motores**   | Gazebo                        | Reais                             |

:::danger[Teste antes na simulação]
Nenhum código deve voar no drone real sem ter funcionado na simulação.
:::
