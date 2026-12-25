# Referenciais

Uma posição só tem sentido quando se sabe a direção de cada eixo. O ROS 2 e a PX4 fazem escolhas diferentes, e esta página mostra como passar de uma para a outra.

## Eixos

Há dois tipos de referencial: o do **mundo**, fixo no chão, e o do **corpo**, que gira junto com o drone. As siglas dão a direção positiva de X, Y e Z, nessa ordem:

| Referencial | ROS 2                                   | PX4                                     |
| ----------- | --------------------------------------- | --------------------------------------- |
| **Mundo**   | **ENU:** leste, norte, cima             | **NED:** norte, leste, baixo            |
| **Corpo**   | **FLU:** frente, esquerda, cima         | **FRD:** frente, direita, baixo         |

As siglas vêm do inglês: *East-North-Up*, *North-East-Down*, *Forward-Left-Up* e *Forward-Right-Down*.

:::danger[Na PX4, subir é Z negativo]
Um ponto 3 m acima da origem tem `z = 3` em ENU e `z = -3` em NED. Confira o sinal na simulação antes de voar.
:::

## Conversão

| De → para       | X         | Y         | Z          |
| --------------- | --------- | --------- | ---------- |
| **ENU → NED**   | `y`       | `x`       | `-z`       |
| **NED → ENU**   | `y`       | `x`       | `-z`       |
| **FLU → FRD**   | `x`       | `-y`      | `-z`       |
| **FRD → FLU**   | `x`       | `-y`      | `-z`       |

A conta é a mesma na ida e na volta. Ela vale para posição, velocidade e aceleração.

Por exemplo, um ponto 2 m a leste, 5 m ao norte e 3 m acima da origem:

```text
ENU: ( 2, 5,  3)
NED: ( 5, 2, -3)
```

## Yaw

O *yaw* é o ângulo para onde aponta a frente do drone, visto de cima. Mudam o zero e o sentido:

|                      | ROS 2 (ENU)     | PX4 (NED)    |
| -------------------- | --------------- | ------------ |
| **Zero aponta para** | Leste           | Norte        |
| **Aumenta no sentido** | Anti-horário  | Horário      |

Para converter, nos dois sentidos:

```python
import math

def converter_yaw(yaw):
    """ENU para NED ou NED para ENU, em radianos, entre -pi e pi."""
    novo = math.pi / 2 - yaw
    return math.atan2(math.sin(novo), math.cos(novo))
```

A velocidade de giro (*yaw rate*) só troca de sinal.

Orientações completas, em quatérnio, também precisam de conversão. Em C++, use a biblioteca [frame_transforms](https://github.com/PX4/px4_ros_com/blob/main/include/px4_ros_com/frame_transforms.h), da própria PX4.

## Unidades

O ROS 2 e as mensagens da PX4 citadas aqui usam o Sistema Internacional:

| Grandeza             | Unidade |
| -------------------- | ------- |
| Distância            | m       |
| Velocidade           | m/s     |
| Aceleração           | m/s²    |
| Ângulo               | rad     |
| Velocidade angular   | rad/s   |

## Nomes no ROS 2

No ROS 2, cada referencial tem um nome, e o pacote TF2 guarda a relação entre eles. Os mais comuns são:

| Nome        | O que é                                                                                        |
| ----------- | ---------------------------------------------------------------------------------------------- |
| `map`       | Fixo no mundo. Não acumula erro com o tempo, mas a posição pode dar saltos ao ser corrigida    |
| `odom`      | Fixo no mundo. A posição muda sem saltos, mas acumula erro com o tempo                         |
| `base_link` | Preso ao corpo do drone                                                                        |

## No Harpia

TODO - Referenciais, posições relativas e unidades usados nas interfaces do Harpia

## Referências

* [REP 103: unidades e eixos no ROS](https://www.ros.org/reps/rep-0103.html)
* [REP 105: nomes dos referenciais](https://www.ros.org/reps/rep-0105.html)
* [Referenciais do ROS 2 e da PX4](https://docs.px4.io/v1.16/en/ros2/user_guide#ros-2-px4-frame-conventions)
