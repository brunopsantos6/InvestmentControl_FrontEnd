# Investment Control Frontend

Aplicação web para controle de investimentos, desenvolvida com Angular, TypeScript e SCSS.

## Pré-requisitos

Antes de começar, você precisará ter instalado em sua máquina:

- [Node.js](https://nodejs.org/) (versão 18 ou superior)
- [npm](https://www.npmjs.com/) (geralmente vem com o Node.js)
- [Git](https://git-scm.com/)
- **Backend rodando**: Este frontend requer que a Investment Control API esteja rodando

## 🚀 Como executar o projeto

### 1. Clone o repositório

### 2. Instale as dependências

```bash
npm install
```

### 3. Configure o ambiente

Certifique-se de que o backend esteja rodando em `http://localhost:3000` (porta padrão da API).

Se a API estiver rodando em uma porta diferente, você pode ajustar a URL base no arquivo de configuração dos serviços.

### 4. Inicie o servidor de desenvolvimento

```bash
ng serve
```

A aplicação estará rodando em `http://localhost:4200`

## Estrutura do Projeto

```
src/
├── app/
│   ├── components/               # Componentes da aplicação
│   │   ├── investment-list/      # Lista de investimentos
│   │   │   ├── investment-list.component.ts
│   │   │   ├── investment-list.component.html
│   │   │   └── investment-list.component.scss
│   │   └── investment-form/      # Formulário de investimentos
│   │       ├── investment-form.component.ts
│   │       ├── investment-form.component.html
│   │       └── investment-form.component.scss
│   ├── models/                   # Modelos e interfaces TypeScript
│   │   └── investment.model.ts
│   ├── services/                 # Serviços para comunicação com API
│   │   └── investment.service.ts
│   ├── app.component.ts          # Componente raiz
│   ├── app.component.html
│   ├── app.component.scss
│   ├── app.config.ts            # Configuração da aplicação
│   └── app.routes.ts            # Configuração de rotas
├── styles.scss                  # Estilos globais
├── index.html                   # HTML principal
└── main.ts                      # Ponto de entrada da aplicação

public/
└── favicon.ico                  # Ícone da aplicação

Arquivos de configuração:
├── angular.json                 # Configuração do Angular CLI
├── package.json                 # Dependências e scripts
├── tsconfig.json               # Configuração do TypeScript
├── tsconfig.app.json           # Configuração específica da aplicação
└── tsconfig.spec.json          # Configuração para testes
```

## 🛠️ Tecnologias Utilizadas

### Frontend Framework
- **Angular 19**: Framework principal
- **TypeScript**: Linguagem de programação
- **SCSS**: Pré-processador CSS
- **RxJS**: Programação reativa

## Integração com Backend

A aplicação se comunica com a API através do `InvestmentService` que realiza chamadas HTTP para:

- `GET /investments` - Listar investimentos
- `POST /investments` - Criar investimento  
- `PUT /investments/:id` - Atualizar investimento
- `DELETE /investments/:id` - Excluir investimento
- `GET /investments/total` - Obter total investido
