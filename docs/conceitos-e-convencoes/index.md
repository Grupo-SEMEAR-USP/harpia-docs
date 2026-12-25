# Conceitos e Convenções

O que é preciso saber para entender e usar o Harpia sem abrir o código:

* **[Arquitetura](./arquitetura.md):** as partes do Harpia e a comunicação com a PX4.
* **[Referenciais](./referenciais.md):** eixos, unidades e sentido dos ângulos no ROS 2 e na PX4.
* **[Alto e Baixo Nível](./alto-e-baixo.md):** as formas de controlar o drone.
* **[Trajetórias](./trajetorias.md):** como o caminho do drone é definido.
* **[Segurança](./seguranca.md):** o que acontece quando algo dá errado.

:::warning[Leia Referenciais antes de enviar comandos]
O ROS 2 e a PX4 usam eixos diferentes. Trocar um pelo outro faz o drone ir para o lado errado, ou descer quando deveria subir.
:::
