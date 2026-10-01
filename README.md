# 🏛️ Real Assessoria Contábil — Landing Page Institucional

Website institucional e landing page moderna, responsiva e de alta conversão desenvolvida para a **Real Assessoria Contábil** (Bauru - SP).

---

## 🚀 Tecnologias Utilizadas

- **[React 19](https://react.dev/)** — Interface declarativa de alto desempenho
- **[TypeScript](https://www.typescriptlang.org/)** — Tipagem estática e segurança de código
- **[Vite 8](https://vitejs.dev/)** — Ferramenta de build e bundling ultrarrápida
- **[Tailwind CSS v4](https://tailwindcss.com/)** — Framework utilitário de estilização
- **[Lucide React](https://lucide.dev/)** — Biblioteca de ícones moderna
- **SEO & Schema.org** — Metadados estruturados para motores de busca (Google)

---

## 📁 Estrutura do Projeto

```text
├── public/                 # Arquivos públicos estáticos
├── src/
│   ├── assets/images/      # Imagens e logotipo da assessoria
│   ├── components/         # Componentes modulares da landing page
│   │   ├── Navbar.tsx          # Cabeçalho com navegação e botão de ação
│   │   ├── Hero.tsx            # Seção principal com banner e chamada
│   │   ├── ServicesSection.tsx # Cardápio interativo de serviços
│   │   ├── BlogSection.tsx     # Artigos e notícias fiscais/tributárias
│   │   ├── FaqSection.tsx      # Perguntas frequentes com busca e categorias
│   │   ├── Footer.tsx          # Rodapé institucional com links e dados
│   │   └── WhatsAppButton.tsx  # Botão flutuante de atendimento WhatsApp
│   ├── data/
│   │   └── accountingData.ts   # Dados de serviços, blog, faq e contato
│   ├── App.tsx             # Componente raiz da aplicação
│   ├── index.css           # Estilos globais e Tailwind v4
│   └── main.tsx            # Ponto de entrada React
├── index.html              # HTML com metatags SEO e Open Graph
├── package.json            # Scripts e dependências
├── tsconfig.json           # Configurações do TypeScript
├── vercel.json             # Configuração otimizada para deploy na Vercel
├── vite.config.ts          # Configuração do Vite
└── .gitignore              # Arquivos ignorados pelo Git
```

---

## 💻 Como Rodar Localmente

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/SEU-USUARIO/real-assessoria-contabil.git
   cd real-assessoria-contabil
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```
   Acesse `http://localhost:3000` no seu navegador.

4. **Gerar a versão de produção (build):**
   ```bash
   npm run build
   ```

5. **Testar o preview local da produção:**
   ```bash
   npm run preview
   ```

---

## 🐙 Passo a Passo: Subir no GitHub

1. Abra o terminal na pasta raiz do projeto.
2. Inicie o repositório Git e faça o primeiro commit:
   ```bash
   git init
   git add .
   git commit -m "feat: landing page Real Assessoria Contábil"
   ```
3. Crie um repositório no seu GitHub (ex.: `real-assessoria-contabil`).
4. Conecte o repositório remoto e suba o código:
   ```bash
   git branch -M main
   git remote add origin https://github.com/SEU-USUARIO/real-assessoria-contabil.git
   git push -u origin main
   ```

---

## ⚡ Passo a Passo: Deploy na Vercel

1. Acesse **[vercel.com](https://vercel.com/)** e faça login com sua conta do GitHub.
2. No painel principal, clique em **"Add New..."** e selecione **"Project"**.
3. Localize e clique em **"Import"** no repositório `real-assessoria-contabil`.
4. As configurações já estão preparadas pelo arquivo `vercel.json`:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Clique no botão azul **"Deploy"**.
6. Em menos de 1 minuto seu site estará online com HTTPS gratuito, CDN global e atualizações automáticas a cada novo commit no GitHub!

---

## 📞 Informações de Contato da Assessoria

- **Razão Social / Nome**: Real Assessoria Contábil
- **Endereço**: Rua Batista de Carvalho 12-72 — Bauru, SP
- **WhatsApp**: (14) 99772-7466
- **CRC**: CRC-SP 2SP034821/O-4
