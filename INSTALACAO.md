# 🍔 Shanksbar - Sistema de Gestão para Lanchonete

Sistema completo de gestão para lanchonetes com três módulos integrados: Administrativo, Caixa/Atendimento e Cozinha.

---

## 📋 Pré-requisitos

Antes de começar, certifique-se de ter instalado em sua máquina:

- **Node.js** (versão 18 ou superior) - [Download aqui](https://nodejs.org/)
- **npm** (geralmente vem com o Node.js)

---

## 🚀 Instalação e Configuração

### 1️⃣ Copiar o Projeto
Transfira a pasta `lanchonete-app` para sua máquina.

### 2️⃣ Instalar Dependências
Abra o terminal/prompt de comando na pasta do projeto e execute:

```bash
npm install
```

### 3️⃣ Configurar o Banco de Dados
Execute os seguintes comandos para criar e configurar o banco de dados:

```bash
npx prisma generate
npx prisma db push
```

### 4️⃣ (Opcional) Popular com Dados de Exemplo
Se quiser adicionar produtos de exemplo ao sistema:

```bash
npx prisma db seed
```

### 5️⃣ Iniciar o Sistema
Para rodar o sistema em modo de desenvolvimento:

```bash
npm run dev
```

O sistema estará disponível em: **http://localhost:3000**

---

## 🎯 Módulos do Sistema

### 🛠️ Administrativo
- **URL**: http://localhost:3000/admin
- **Senha padrão**: `admin123`
- **Funcionalidades**:
  - Gerenciar produtos do cardápio
  - Adicionar, editar e excluir itens
  - Visualizar relatórios de vendas
  - Acompanhar pedidos

### 🛒 Caixa / Atendimento (POS)
- **URL**: http://localhost:3000/pos
- **Funcionalidades**:
  - Criar e gerenciar comandas
  - Registrar pedidos
  - Adicionar itens aos pedidos
  - Fechar contas
  - Visualizar total por comanda

### 👨‍🍳 Cozinha
- **URL**: http://localhost:3000/kitchen
- **Funcionalidades**:
  - Visualizar fila de pedidos
  - Marcar itens como preparados
  - Atualizar status dos pedidos
  - Gerenciar produção

---

## ⚙️ Configuração Avançada

### Alterar Senha do Administrador

Crie ou edite o arquivo `.env` na raiz do projeto:

```env
ADMIN_PASSWORD=suaSenhaPersonalizada
```

### Banco de Dados

O sistema utiliza **SQLite** por padrão (arquivo `dev.db`). Para usar outro banco de dados:

1. Edite o arquivo `prisma/schema.prisma`
2. Configure a conexão no arquivo `.env`
3. Execute `npx prisma db push` novamente

---

## 📦 Comandos Úteis

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Cria a versão de produção |
| `npm start` | Inicia a versão de produção |
| `npx prisma studio` | Abre interface visual do banco de dados |
| `npx prisma db push` | Sincroniza o schema com o banco |
| `npx prisma generate` | Gera o Prisma Client |

---

## 🔧 Solução de Problemas

### Erro ao executar comandos npm
Se você estiver no Windows e receber erro de execução de scripts:

```bash
powershell -ExecutionPolicy Bypass -Command "npm install"
```

### Banco de dados não foi criado
Execute novamente:

```bash
npx prisma generate
npx prisma db push
```

### Porta 3000 já está em uso
Altere a porta no comando:

```bash
npm run dev -- -p 3001
```

---

## 🌐 Acesso em Rede Local

Para acessar o sistema de outros dispositivos na mesma rede:

1. Descubra o IP da máquina que está rodando o servidor
   - Windows: `ipconfig` no CMD
   - Linux/Mac: `ifconfig` no terminal

2. Acesse de outro dispositivo usando:
   - `http://SEU_IP:3000`
   - Exemplo: `http://192.168.1.100:3000`

---

## 📱 Estrutura do Projeto

```
lanchonete-app/
├── app/                    # Páginas e rotas do Next.js
│   ├── admin/             # Módulo administrativo
│   ├── pos/               # Módulo de caixa/atendimento
│   ├── kitchen/           # Módulo da cozinha
│   └── api/               # Rotas da API
├── components/            # Componentes reutilizáveis
├── lib/                   # Utilitários e configurações
├── prisma/                # Schema e migrações do banco
├── public/                # Arquivos estáticos
└── .env                   # Variáveis de ambiente
```

---

## 🔐 Segurança

- ✅ Área administrativa protegida por senha
- ✅ Sessões com cookies HTTP-only
- ✅ Middleware de autenticação
- ⚠️ **Importante**: Altere a senha padrão em produção!

---

## 🆘 Suporte

Em caso de dúvidas ou problemas:

1. Verifique se todos os pré-requisitos estão instalados
2. Certifique-se de que executou todos os comandos na ordem correta
3. Confira se a porta 3000 está disponível
4. Revise os logs de erro no terminal

---

## 📄 Licença

Este projeto foi desenvolvido para uso interno.

---

**Desenvolvido com ❤️ usando Next.js, Prisma e TypeScript**
