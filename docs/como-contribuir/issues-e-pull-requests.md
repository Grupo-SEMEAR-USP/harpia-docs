# Issues e pull requests

O processo é o mesmo para o código e para a documentação:

* **Achou um erro ou tem uma sugestão?** [Abra uma *issue*](#como-abrir-uma-issue). Não precisa instalar nada.
* **Quer fazer a mudança você mesmo?** [Crie uma *branch*](#como-criar-uma-branch) e [abra um *pull request*](#como-abrir-um-pull-request).

## Como abrir uma issue

Uma *issue* registra um problema ou uma ideia, para o grupo discutir e acompanhar. Abra uma quando:

* Encontrar um erro e não for corrigi-lo na hora;
* Sentir falta de uma funcionalidade, de uma página ou de uma explicação;
* Quiser propor uma mudança grande, antes de começar.

Para corrigir algo pequeno, como um erro de digitação, abra direto um [*pull request*](#como-abrir-um-pull-request).

:::info[Em qual repositório?]
A documentação e o código ficam em repositórios separados. Se o problema é no **texto ou no site**, abra a *issue* no [repositório da documentação](https://github.com/Grupo-SEMEAR-USP/harpia-docs/issues). Se é no **funcionamento do pacote Harpia**, abra no [repositório do Harpia](https://github.com/PedrohvFreitas/harpia-2.0/issues).
:::

**Como abrir:**

1. No GitHub, entre no repositório e abra a aba **Issues**.
2. Pesquise se alguém já relatou o mesmo assunto. Se sim, comente na *issue* que já existe.
3. Clique em **New issue**.
4. Escreva um título que se entenda sozinho e preencha a descrição.

| Evite              | Prefira                                                  |
| ------------------ | -------------------------------------------------------- |
| "Erro na doc"      | "Comando de instalação falha no Ubuntu 24.04"            |
| "Melhorar página"  | "Explicar como calibrar a bússola em Primeiros Passos"   |
| "Drone não voa"    | "Decolagem falha na simulação logo depois de armar"      |

Para um erro, use este modelo na descrição:

```md
**Onde:** link da página, ou o comando e o pacote com o problema

**O que acontece:** descreva o erro e cole a mensagem, se houver

**O que deveria acontecer:** o resultado esperado

**Ambiente:** sistema operacional e versões, se fizer diferença
```

Para uma sugestão:

```md
**O que falta:** o que você procurou e não encontrou

**Sugestão:** o que poderia ser feito e onde
```

## Como criar uma branch

Nunca trabalhe direto na `main`. Cada mudança tem a sua própria *branch*, com o nome neste formato:

```text
tipo/nome-curto
```

O **tipo** diz que mudança é essa:

| Tipo        | Quando usar                                                  | Exemplo                       |
| ----------- | ------------------------------------------------------------ | ----------------------------- |
| `feat/`     | Algo novo: uma página, uma seção, uma funcionalidade         | `feat/pagina-calibracao`      |
| `fix/`      | Corrigir um erro: *bug*, informação errada, link quebrado    | `fix/comando-instalacao`      |
| `docs/`     | Melhorar um texto que já existe                              | `docs/explicar-modos-de-voo`  |
| `refactor/` | Reorganizar páginas ou código sem mudar o resultado          | `refactor/dividir-instalacao` |
| `test/`     | Criar ou corrigir testes                                     | `test/fila-de-comandos`       |
| `style/`    | Mudar só a aparência: cores do site, formatação do código    | `style/contraste-tema-claro`  |
| `chore/`    | Manutenção: dependências, configuração, publicação           | `chore/atualizar-docusaurus`  |

:::tip[Na dúvida entre dois tipos]
Pense no motivo da mudança. Se algo estava **errado**, é `fix/`. Se algo **não existia**, é `feat/`. Se já existia e só ficou **mais claro**, é `docs/`.
:::

No nome, use de duas a quatro palavras que digam o que muda. Se a *branch* precisa de dois nomes, provavelmente são duas mudanças: faça uma *branch* para cada.

## Como escrever commits

Os *commits* usam os mesmos tipos, seguidos de dois pontos e de uma frase curta:

```text
feat: adiciona página de calibração
fix: corrige comando de instalação
docs: explica a diferença entre os modos de voo
```

* Comece com um verbo no presente: *adiciona*, *corrige*, *remove*.
* Não coloque ponto final.
* Faça um *commit* por assunto. É mais fácil de revisar e de desfazer.

## Como abrir um pull request

Um *pull request* (PR) é o pedido para a sua mudança entrar na `main`. Outra pessoa revisa antes. Cada PR deve tratar de um assunto só.

**1. Atualize a `main` e crie a *branch*:**

```bash
git switch main
git pull
git switch -c feat/pagina-calibracao
```

:::note[Sem permissão de escrita no repositório?]
Clique em **Fork** no GitHub, clone a sua cópia e siga os mesmos passos nela. O *pull request* sai do seu *fork* para o repositório original.
:::

**2. Faça a mudança e confira o resultado.** O que conferir depende do repositório: veja [Código](./codigo/index.md) ou [Documentação](./documentacao/adicionando-paginas.md#conferindo).

**3. Faça o *commit* e envie:**

```bash
git status
git add caminho/do/arquivo
git commit -m "feat: adiciona página de calibração"
git push -u origin feat/pagina-calibracao
```

O `git status` mostra o que mudou. Inclua no `git add` só o que faz parte da mudança.

**4. Abra o PR.** No GitHub, clique em **Compare & pull request**, que aparece na página do repositório depois do envio. Confira se o destino é a `main`.

**5. Preencha o título e a descrição.** O título segue o formato dos *commits*. Na descrição, use este modelo:

```md
**O que muda:** resumo em uma ou duas frases

**Por quê:** o motivo ou o problema resolvido

**Como conferir:** a página ou o comando, e o que esperar

Closes #12
```

`Closes #12` fecha a *issue* número 12 quando o PR for aceito. Troque pelo número certo ou apague a linha se não houver *issue*.

**6. Peça a revisão** em **Reviewers**, na lateral da página.

:::tip[Ainda não terminou?]
Abra como rascunho, em **Create draft pull request**. O grupo já consegue acompanhar e comentar, mas sabe que ainda não é hora de revisar.
:::

### Durante a revisão

* Para fazer um ajuste, faça outro *commit* na mesma *branch* e envie com `git push`. O PR se atualiza sozinho.
* Responda aos comentários, mesmo que seja só para avisar que corrigiu.
* Ao revisar o PR de alguém, explique o motivo de cada pedido e diga o que é obrigatório e o que é sugestão.

### Depois de aceito

Apague a *branch* no GitHub, em **Delete branch**, e atualize a sua cópia:

```bash
git switch main
git pull
git branch -d feat/pagina-calibracao
```

Se o `git branch -d` reclamar que a *branch* não foi incorporada, confirme no GitHub que o PR foi aceito e use `-D` no lugar de `-d`.
