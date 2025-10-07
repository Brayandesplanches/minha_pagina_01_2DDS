# NEXUS - Conectando Talentos a Oportunidades

NEXUS é uma plataforma moderna e responsiva, desenhada para conectar estudantes a vagas de emprego e permitir que empresas criem perfis detalhados para atrair os melhores talentos. Este projeto foi desenvolvido com React, Vite, Tailwind CSS e Shadcn/ui, focando em uma experiência de usuário limpa e intuitiva.

## Funcionalidades Principais

- **Autenticação de Usuários:** Sistema de login e registro com perfis distintos para estudantes e empresas.
- **Navegação Simplificada:** Uma barra de navegação inferior facilita o acesso às seções principais da aplicação.
- **Dashboard do Estudante:** Painel com estatísticas, visualização de vagas e empresas parceiras.
- **Perfis Empresariais Detalhados:** As empresas podem criar e gerenciar seus perfis, incluindo informações sobre a cultura, benefícios e requisitos.
- **Busca e Filtragem de Vagas:** Os estudantes podem pesquisar e filtrar vagas de acordo com seus interesses e qualificações.

## Como Executar o Projeto

Para executar o projeto em seu ambiente de desenvolvimento local, siga os passos abaixo.

### Pré-requisitos

- Node.js (versão 18 ou superior)
- pnpm (ou outro gerenciador de pacotes como npm ou yarn)

### Instalação e Execução

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/seu-usuario/nexus-app.git
   cd nexus-app
   ```

2. **Instale as dependências:**
   ```bash
   pnpm install
   ```

3. **Inicie o servidor de desenvolvimento:**
   ```bash
   pnpm run dev
   ```

A aplicação estará disponível em `http://localhost:5173`.

## Estrutura do Projeto

A estrutura de pastas do projeto está organizada da seguinte forma:

```
nexus-app/
├── public/              # Arquivos estáticos
├── src/
│   ├── assets/          # Imagens e outros ativos
│   ├── components/      # Componentes React da aplicação
│   │   ├── ui/          # Componentes do Shadcn/ui
│   │   └── ...
│   ├── hooks/           # Hooks personalizados
│   ├── lib/             # Funções utilitárias
│   ├── App.jsx          # Componente principal e roteamento
│   └── main.jsx         # Ponto de entrada da aplicação
├── .gitignore           # Arquivos e pastas a serem ignorados pelo Git
├── index.html           # Template HTML principal
├── package.json         # Dependências e scripts
└── vite.config.js       # Configurações do Vite
```

## Tecnologias Utilizadas

- **React:** Biblioteca para construção de interfaces de usuário.
- **Vite:** Ferramenta de build para desenvolvimento web moderno.
- **Tailwind CSS:** Framework de estilização CSS.
- **Shadcn/ui:** Coleção de componentes de UI para React.
- **React Router DOM:** Para o gerenciamento de rotas.
- **Lucide React:** Biblioteca de ícones.

## Autor

Desenvolvido por **Manus AI**.