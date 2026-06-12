# Mini Sistema de Chamados

## Descrição

Este projeto consiste em um Mini Sistema de Chamados desenvolvido em TypeScript para demonstrar a aplicação de padrões de projeto.

O sistema permite:

* Abrir um chamado;
* Informar título, descrição e prioridade;
* Validar os dados do chamado;
* Alterar o estado do chamado;
* Registrar ações em um histórico.

Os dados são armazenados apenas em memória, sem utilização de banco de dados.

---

## Linguagem Utilizada

* TypeScript
* Node.js

---

## Formato da Aplicação

Aplicação de linha de comando (Console).

---

## Como Executar

### Instalar dependências

```bash
npm install
```

### Executar o sistema

```bash
npm start
```

---

## Estrutura do Projeto

```text
src
│
├── models
│   └── Chamado.ts
│
├── states
│   ├── EstadoChamado.ts
│   ├── AbertoState.ts
│   ├── EmAtendimentoState.ts
│   └── FinalizadoState.ts
│
├── validators
│   ├── Validador.ts
│   ├── ValidadorBasico.ts
│   ├── ValidadorDecorator.ts
│   ├── ValidadorDescricao.ts
│   └── ValidadorPrioridade.ts
│
└── index.ts
```

---

## Padrões de Projeto Utilizados

### 1. Decorator (Padrão Estrutural)

O padrão Decorator foi utilizado para implementar as validações do chamado.

Com ele, novas regras de validação podem ser adicionadas sem modificar as classes já existentes.

Classes relacionadas:

* Validador.ts
* ValidadorBasico.ts
* ValidadorDecorator.ts
* ValidadorDescricao.ts
* ValidadorPrioridade.ts

Benefício:

* Extensibilidade;
* Reutilização de código;
* Baixo acoplamento.

---

### 2. State (Padrão Comportamental)

O padrão State foi utilizado para controlar os estados do chamado.

Estados implementados:

* Aberto
* Em Atendimento
* Finalizado

Cada estado possui seu próprio comportamento e sabe para qual estado deve avançar.

Classes relacionadas:

* EstadoChamado.ts
* AbertoState.ts
* EmAtendimentoState.ts
* FinalizadoState.ts

Benefício:

* Elimina diversos condicionais ("if/else").
* Facilita a manutenção do código.
* Organiza melhor as regras de transição de estados.

---

## Exemplo de Execução

```text
===== SISTEMA DE CHAMADOS =====

Chamado aberto com sucesso!

Título: Erro no Login
Descrição: Usuário não consegue acessar o sistema
Prioridade: Alta

Estado atual: Aberto
Estado atual: Em Atendimento
Estado atual: Finalizado

Histórico:
- Chamado criado
- Alterado para Em Atendimento
- Alterado para Finalizado
```

---

## Autor

Junior Silva

---

## Uso de IA

Foi utilizada a ferramenta ChatGPT como apoio no planejamento da estrutura do sistema, na aplicação dos padrões de projeto e na revisão do código.

Todo o código foi analisado, compreendido e executado antes da entrega.
