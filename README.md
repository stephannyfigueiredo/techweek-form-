# TechWeek 2026 — Formulário de Inscrição

Projeto desenvolvido em React com Vite para o formulário de inscrição do evento fictício **TechWeek 2026** (Projeto Guiado — Senai Maracanã).

## Tecnologias utilizadas

- **React** + **Vite**
- **React Hook Form** — gerenciamento de formulário e regras de validação
- **React-Toastify** — notificações de erro de validação, cancelamento e acompanhamento de envio (`toast.promise`)
- **SweetAlert2** — alerts personalizados de confirmação, sucesso, limpeza e toast de confirmação

## Funcionalidades

- Validação em tempo real (`mode: 'onTouched'`) e no envio para os campos:
  - **Nome completo** (obrigatório, mínimo de 3 caracteres)
  - **E-mail** (obrigatório, formato válido)
  - **Idade** (obrigatório, entre 16 e 100 anos)
  - **Trilha** (`React Básico`, `React Avançado` ou `Node.js`)
  - **Turno** (`Manhã` ou `Noite`)
  - **Termos** (aceite obrigatório)
- Toast de erro informando a quantidade de campos inválidos ao tentar enviar.
- Modal de confirmação com resumo dos dados (`Confirmar` ou `Corrigir`).
- Toast informativo ao optar por revisar/corrigir os dados.
- Envio simulado com duração de 2 segundos (`src/utils/api.js`):
  - E-mails terminados em `@erro.com` simulam falha no servidor.
  - Demais e-mails concluem com sucesso, exibem modal de boas-vindas e limpam o formulário.
- Botão **Limpar** com confirmação em modal de aviso antes de resetar os campos.

## Estrutura de pastas

```text
src/
├── components/
│   └── FormInscricao.jsx
├── utils/
│   ├── alertas.js
│   └── api.js
├── App.css
├── App.jsx
├── index.css
└── main.jsx
```

## Como executar

1. Instale as dependências:

```bash
npm install
```

2. Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

3. Outros scripts disponíveis:

```bash
npm run lint   # executa o oxlint
npm run build  # gera o build de produção em dist/
```
