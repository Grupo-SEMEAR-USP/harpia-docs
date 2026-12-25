# Código

Esta página é um guia para a realização de contribuições ao código do pacote [Harpia](https://github.com/PedrohvFreitas/harpia-2.0). O passo a passo para subir as mudanças ao *Github* está em [Issues e pull requests](../issues-e-pull-requests.md).

## Onde mexer

TODO - Explicação da arquitetura do Harpia

## Nomes

Para nomeação dentro do projeto, a seguinte convenção foi utilizada (e é encorajada):

| O que                                     | Formato            | Exemplo                  |
| ----------------------------------------- | ------------------ | ------------------------ |
| Pacotes ROS 2                             | `snake_case`       | `harpia_flight`          |
| Arquivos `.py`, `.cpp`, `.hpp` e `.yaml`  | `snake_case`       | `command_queue.cpp`      |
| Parâmetros                                | `snake_case`       | `max_acceleration`       |
| Funções em Python                         | `snake_case`       | `fly_waypoints`          |
| Funções em C++                            | `camelCase`        | `acquireControl`         |
| Classes                                   | `PascalCase`       | `TrajectoryPlanner`      |
| Mensagens e ações                         | `PascalCase`       | `FollowWaypoints.action` |
| Constantes em Python                      | `UPPER_SNAKE_CASE` | `REPLAN_LATENCY`         |

## Unidades e eixos

Consulte a seção de [Conceitos e Convenções](../../conceitos-e-convencoes/index.md) 
