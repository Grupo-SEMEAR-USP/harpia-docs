# Sintaxe Markdown

As páginas são escritas em Markdown, um formato de texto simples. Aqui estão os elementos mais usados, com o código e o resultado de cada um.

## Texto

```md
Texto em **negrito**, em *itálico* e com `código` no meio da frase.
```

Texto em **negrito**, em *itálico* e com `código` no meio da frase.

Deixe uma linha em branco para começar um parágrafo novo.

## Títulos

```md
# Título da página
## Seção
### Subseção
```

Use um único `#` por página, na primeira linha. Os títulos `##` e `###` aparecem sozinhos no sumário à direita.

## Listas

```md
* Item
* Outro item
    * Item dentro de outro

1. Primeiro passo
2. Segundo passo
```

* Item
* Outro item
    * Item dentro de outro

1. Primeiro passo
2. Segundo passo

## Links

```md
[Site da PX4](https://px4.io/)
[Primeiros Passos](./primeiros-passos.md)
[Estrutura do repositório](./primeiros-passos.md#estrutura-do-repositório)
```

* [Site da PX4](https://px4.io/)
* [Primeiros Passos](./primeiros-passos.md)
* [Estrutura do repositório](./primeiros-passos.md#estrutura-do-repositório)

Para outra página da documentação, aponte para o arquivo `.md`. Para uma parte específica dela, acrescente `#` e o título em letras minúsculas, com hífens no lugar dos espaços.

## Imagens

Coloque a imagem em `static/img/` e escreva o caminho sem o `static`:

```md
![Drone Harpia em voo](/img/drone.jpg)
```

O texto entre colchetes descreve a imagem. Ele é usado por leitores de tela e aparece quando a imagem não carrega.

## Caixa de código

Coloque o código entre três crases e escreva a linguagem logo depois das primeiras, para ele ficar colorido:

````md
```python
print("Olá, Harpia!")
```
````

```python
print("Olá, Harpia!")
```

Algumas opções são `python`, `cpp`, `yaml` e `json`. Para comandos de terminal, use `bash`.

### Com título

````md
```python title="missao.py"
print("Decolando")
```
````

```python title="missao.py"
print("Decolando")
```

### Com linhas destacadas

Os números entre chaves são as linhas que ficam destacadas:

````md
```python {2}
altura = 5
decolar(altura)
pousar()
```
````

```python {2}
altura = 5
decolar(altura)
pousar()
```

### Mostrando as próprias crases

Para mostrar uma caixa de código sem que ela seja interpretada, coloque-a dentro de outra com **quatro** crases. É assim que os exemplos desta página foram feitos.

## Caixas de aviso

```md
:::tip[Dica]
Um atalho ou uma sugestão.
:::
```

:::tip[Dica]
Um atalho ou uma sugestão.
:::

O texto entre colchetes é o título e é opcional. Troque `tip` pelo tipo que combina com o conteúdo:

:::note
`note`: uma observação.
:::

:::info
`info`: um contexto que ajuda a entender o assunto.
:::

:::warning
`warning`: algo que pode dar errado.
:::

:::danger
`danger`: risco de acidente, de dano ao equipamento ou de perda de dados.
:::

## Tabelas

```md
| Parâmetro | Unidade | Descrição         |
| --------- | ------- | ----------------- |
| `altura`  | m       | Altura de voo     |
| `vel`     | m/s     | Velocidade máxima |
```

| Parâmetro | Unidade | Descrição         |
| --------- | ------- | ----------------- |
| `altura`  | m       | Altura de voo     |
| `vel`     | m/s     | Velocidade máxima |

## Conteúdo que abre e fecha

```md
<details>
<summary>Ver o log completo</summary>

Conteúdo escondido, que pode ter **Markdown** também.

</details>
```

<details>
<summary>Ver o log completo</summary>

Conteúdo escondido, que pode ter **Markdown** também.

</details>

As linhas em branco depois do `summary` e antes do fechamento são necessárias.

## Cuidado com `<` e `{`

O Docusaurus trata esses dois caracteres como código, e eles podem impedir o site de ser gerado. No meio do texto, coloque-os entre crases:

```md
O tipo `vector<int>` e a variável `{altura}`.
```

O tipo `vector<int>` e a variável `{altura}`.

## Para saber mais

A [documentação do Docusaurus](https://docusaurus.io/docs/markdown-features) lista todos os recursos disponíveis.
