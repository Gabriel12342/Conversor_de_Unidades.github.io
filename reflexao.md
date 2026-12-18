# Reflexão Crítica — Curso de Git e GitHub (CEFET-MG)

Este documento consolida a análise crítica da nossa dupla sobre os aprendizados adquiridos ao longo dos 7 módulos do curso **Fundamentos de Git e GitHub** e como cada prática foi aplicada no desenvolvimento do **Conversor de Unidades**.

---

## 1. Evolução ao Longo dos Módulos

- **Módulo 1 — Fundamentos e Configuração do Ambiente:**
  Entender a diferença entre controle de versão distribuído (Git) e hospedagem colaborativa (GitHub), além de configurar identidade global (`user.name`, `user.email`) e aliases (`st`, `lg`), criou a base para trabalhar com rastreabilidade desde o primeiro commit.

- **Módulo 2 — Ciclo de Vida Local:**
  Compreender as três zonas do Git (*Working Directory*, *Staging Area* e *Repositório Local*), ignorar arquivos desnecessários com `.gitignore` e adotar **Conventional Commits** transformou o histórico de commits em uma documentação viva do projeto, eliminando mensagens vagas como `"atualização"`.

- **Módulo 3 — Desfazendo Erros e Manipulação do Histórico:**
  Aprender a diferença entre `git restore` (descarte local), `git commit --amend` (correção segura apenas em commits locais) e `git revert` (reversão segura preservando histórico compartilhado) trouxe confiança para corrigir falhas sem correr o risco de perder código ou quebrar o repositório da equipe.

- **Módulo 4 — Conectando com o GitHub (SSH e Sincronização):**
  Configurar chaves SSH (`ed25519`) eliminou a fricção de autenticação e consolidou a rotina de sincronização entre máquina local e nuvem com `remote`, `push`, `pull`, `fetch` e `clone`.

- **Módulo 5 — Ramificações, Merge e Rebase:**
  Trabalhar com branches temáticas (`feature/`, `fix/`, `docs/`) permitiu desenvolver código em paralelo sem quebrar a `main`. Na prática, resolver conflitos de merge manualmente mostrou que conflitos não são erros graves, mas um mecanismo de proteção para que nenhuma alteração seja sobrescrita sem decisão consciente.

- **Módulo 6 — Trabalho em Equipe e Fluxo Colaborativo:**
  Foi o ponto de virada do curso. Usar **Issues** com labels/assignees, abrir **Pull Requests** bem descritos vinculados com `Closes #N` e praticar **Code Review** objetivo (com `[Sugestão]`, `[Bloqueador]` e `[Opcional]`) mostrou como equipes reais mantêm qualidade e comunicação técnica organizada.

- **Módulo 7 — GitHub Pages:**
  Publicar aplicações estáticas diretamente a partir da branch `main` fechou o ciclo completo: do código local versionado até um endereço público acessível na web, com atualização automática a cada merge.

---

## 2. Aplicação Prática no Projeto Integrador

Neste projeto (**Conversor de Unidades**), dividimos as responsabilidades em 3 Issues e 3 branches independentes (`feature/estrutura-html-css`, `feature/logica-conversao-js` e `docs/readme-e-reflexao`). Isso permitiu que a interface (`index.html`/`style.css`), a lógica (`script.js`) e a documentação (`README.md`/`reflexao.md`) evoluíssem de forma organizada e fossem integradas na `main` somente após revisão via Pull Request.

---

## 3. Considerações Individuais

### Rafael Alves (@rafa16w34)
O maior aprendizado para mim foi enxergar o Git não apenas como um "backup de código", mas como uma ferramenta de engenharia e colaboração. A combinação de commits pequenos e semânticos, Pull Requests revisados antes do merge e fechamento automático de Issues tornou o desenvolvimento em dupla muito mais organizado e seguro do que trocar arquivos manualmente.

### Gabriel Alves Faria (@Gabriel12342)
Trabalhar com Git e GitHub ao longo do curso mostrou na prática como organizar um projeto em equipe de verdade. Aprender a separar funcionalidades em branches, revisar código nos Pull Requests e publicar o resultado final direto no GitHub Pages deu muito mais segurança e profissionalismo ao nosso desenvolvimento.
