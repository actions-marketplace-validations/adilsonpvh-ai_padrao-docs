# Segurança

## O que este projeto executa

- `docs_check.py` não grava nem apaga nada no repositório analisado.
- A auditoria e o `--affected` chamam o `git`: use-os só em repositório de confiança, não numa pasta recebida pronta (zip, cópia) de quem você não conhece.
- O `--hook` roda sozinho, por isso não usa `git`, não abre processo nem conexão, não segue link e só lê dentro do projeto. Ele grava o estado da sessão em `~/.cache/padrao-docs/`.
- Caminhos escritos dentro dos docs (links, `> Fonte:`, caminhos entre crases) nunca são abertos como caminho absoluto, URL ou caminho de rede (`\servidor`): só são comparados com a lista de arquivos do próprio repositório.
- A GitHub Action só roda esse script; as entradas chegam por variável de ambiente, sem interpolação no comando.
- A skill instrui o agente a não executar runbooks nem planos escritos em docs sem pedido explícito.

## Como relatar uma falha

Use **Security → Report a vulnerability** neste repositório (aviso privado do GitHub). Se a opção não aparecer, abra uma issue pedindo um contato privado, **sem** detalhes da falha.

Inclua: versão (`python docs_check.py --version`), sistema operacional, o menor repositório de exemplo que reproduz o problema e o que você esperava.
