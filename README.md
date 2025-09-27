# Bank Backoffice Angular

Uma aplicação Angular para gerenciamento bancário, construída com microfrontends, componentes standalone, Design System e boas práticas de performance e escalabilidade.

## Tecnologias utilizadas

Angular 16+

Angular Material

NxJS (monorepo e microfrontends)

RxJS

NxJS (para microfrontends)

Jest (testes unitários)

Sass (SCSS)

Node.js ≥18.x, npm

## Funcionalidades Principais

Dashboard para visualizar contas e saldos.

Formulários para cadastro e edição de clientes.

Componentes standalone para maior modularidade.

Lazy loading e RxJS para otimização de performance.

Testes unitários.

NxJS para gerenciar múltiplos apps e bibliotecas dentro do mesmo repositório.

## Como Rodar o Projeto

Pré-requisitos

Node.js ≥18.x

npm

Angular CLI (npm install -g @angular/cli)

Nx CLI (npm install -g nx)

Instalar dependências

npm install

Rodar projeto
nx serve

nx serve bank-backoffice

Acesse: http://localhost:

Rodar teste

npx jest

## Boas práticas

Componentes Standalone: desacoplamento e reutilização.

Lazy Loading: melhora performance no carregamento inicial.

RxJS Observables: gerenciamento de streams de dados.

Design System: consistência visual e padronização.

Testes Unitários: garantindo estabilidade e qualidade do código.
