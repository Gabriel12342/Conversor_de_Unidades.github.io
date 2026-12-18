# Conversor de Unidades — Projeto Integrador Final

Aplicação web responsiva para conversão rápida de unidades, desenvolvida em dupla como **Projeto Integrador Final** do curso **Fundamentos de Git e GitHub (CEFET-MG)** e publicada via **GitHub Pages**.

## Demonstração Online (GitHub Pages)
Acesse a aplicação publicada:
👉 **https://gabriel12342.github.io/Conversor_de_Unidades.github.io/**

## Funcionalidades
- **Temperatura:** conversão entre Celsius (`°C`), Fahrenheit (`°F`) e Kelvin (`K`).
- **Distância:** conversão entre Metros (`m`), Quilômetros (`km`), Centímetros (`cm`) e Milhas (`mi`).
- **Bases Numéricas:** conversão entre Decimal (base 10), Binário (base 2) e Hexadecimal (base 16), com validação de caracteres por base.
- **Inversão rápida:** botão `⇄` para alternar instantaneamente unidade de origem e destino.
- **Histórico recente:** armazena e exibe as últimas 5 conversões realizadas, com opção para limpar o histórico.
- **Layout responsivo:** interface em tema escuro adaptada para desktop e dispositivos móveis.

## Estrutura do Projeto
```text
Conversor_de_Unidades.github.io/
├── index.html     # Estrutura semântica da aplicação e abas
├── style.css      # Estilização em tema escuro e responsividade
├── script.js      # Lógica de conversão, validações e histórico
├── reflexao.md    # Análise crítica dos aprendizados do curso
└── README.md      # Documentação do projeto
```

## Tecnologias Utilizadas
- HTML5
- CSS3
- JavaScript (ES6+)
- Git & GitHub (Branches, Issues, Pull Requests, Code Review e GitHub Pages)

## Como Executar Localmente
1. Clone o repositório:
   ```bash
   git clone https://github.com/Gabriel12342/Conversor_de_Unidades.github.io.git
   ```
2. Entre na pasta do projeto e abra o arquivo `index.html` diretamente no navegador (ou utilize a extensão *Live Server* no VS Code).

## Fluxo Colaborativo Adotado
Todo o desenvolvimento seguiu o **GitHub Flow** trabalhado no curso:
- Organização das demandas em **Issues** (`#1`, `#2` e `#3`) com labels e responsáveis.
- Desenvolvimento isolado em **3 branches** (`feature/estrutura-html-css`, `feature/logica-conversao-js` e `docs/readme-e-reflexao`).
- Commits padronizados com **Conventional Commits** (`feat:`, `style:`, `docs:`).
- Integração via **Pull Requests** com revisão cruzada e encerramento automático das Issues via `Closes #N`.

## Integrantes da Dupla
- **Gabriel Alves Faria** — [@Gabriel12342](https://github.com/Gabriel12342)
- **Rafael Alves** — [@rafa16w34](https://github.com/rafa16w34)
