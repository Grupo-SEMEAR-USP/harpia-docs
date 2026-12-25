# Git

O Git guarda o histórico do código e permite que várias pessoas trabalhem nele ao mesmo tempo. Esta página cobre a configuração e os comandos do dia a dia. Para nomes de *branch*, formato dos *commits* e *pull requests*, veja [Issues e pull requests](../como-contribuir/issues-e-pull-requests.md).

## Primeira configuração

Diga ao Git quem você é, com o mesmo e-mail da sua conta no GitHub:

```bash
git config --global user.name "Seu Nome"
git config --global user.email "voce@exemplo.com"
```

Esse nome e esse e-mail ficam visíveis nos seus *commits*.

## Chave SSH

A chave SSH identifica o seu computador no GitHub, sem pedir senha. Ela é necessária para baixar os repositórios restritos do grupo.

**1. Crie a chave.** Aperte `Enter` para aceitar o local sugerido:

```bash
ssh-keygen -t ed25519 -C "voce@exemplo.com"
```

**2. Copie a parte pública:**

```bash
cat ~/.ssh/id_ed25519.pub
```

**3. Cadastre no GitHub**, em **Settings → SSH and GPG keys → New SSH key**, e cole o que foi mostrado.

**4. Teste:**

```bash
ssh -T git@github.com
```

Deve aparecer uma mensagem com o seu nome de usuário.

:::danger[Nunca compartilhe a chave privada]
Só o arquivo que termina em `.pub` pode ser mostrado. O outro, `id_ed25519`, dá acesso à sua conta.
:::

## Dia a dia

| Comando                          | O que faz                                                     |
| -------------------------------- | ------------------------------------------------------------- |
| `git status`                     | Mostra a *branch* atual e o que mudou                         |
| `git diff`                       | Mostra as linhas alteradas                                    |
| `git pull`                       | Baixa as novidades da *branch* atual                          |
| `git switch nome`                | Troca de *branch*. Com `-c`, cria uma nova                    |
| `git add arquivo`                | Escolhe o que entra no próximo *commit*                       |
| `git commit -m "mensagem"`       | Registra as mudanças escolhidas                               |
| `git push`                       | Envia os *commits* para o GitHub                              |
| `git log --oneline --graph`      | Mostra o histórico resumido                                   |

:::note[Dois repositórios na mesma pasta]
No [ambiente do grupo](../primeiros-passos/preparacao-do-ambiente.md), a pasta `eletroquad27` é o repositório das imagens Docker, e `eletroquad27/colcon_ws/src` é o do código da competição. Confira em qual está antes de um *commit*.
:::

## Como desfazer

| Situação                                              | Comando                                  |
| ----------------------------------------------------- | ---------------------------------------- |
| Tirar um arquivo do próximo *commit*, sem perder a mudança | `git restore --staged arquivo`      |
| Corrigir a mensagem do último *commit*, ainda não enviado | `git commit --amend`                 |
| Desfazer um *commit* já enviado, com um novo *commit* | `git revert codigo-do-commit`            |
| Guardar mudanças para depois                          | `git stash`, e `git stash pop` para trazer de volta |
| Descartar as mudanças de um arquivo                   | `git restore arquivo`                    |

:::warning
`git restore arquivo` apaga as mudanças que ainda não estão em um *commit*, sem volta.
:::

## Conflitos

Um conflito acontece quando duas pessoas mudam o mesmo trecho. O Git marca o arquivo assim:

```text
<<<<<<< HEAD
a sua versão
=======
a versão que está chegando
>>>>>>> main
```

Para resolver:

1. Edite o trecho, deixe só o que deve ficar e apague as três linhas de marcação.
2. Rode `git add` no arquivo.
3. Rode `git commit` para concluir.

Para desistir e voltar ao estado anterior, rode `git merge --abort`.

## Para saber mais

* [Pro Git](https://git-scm.com/book/pt-br/v2), livro gratuito em português
* [Learn Git Branching](https://learngitbranching.js.org/?locale=pt_BR), exercícios interativos sobre *branches*
* [SSH no GitHub](https://docs.github.com/pt/authentication/connecting-to-github-with-ssh)
