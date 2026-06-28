# UpHere
Um projeto full stack de gerenciamento de arquivos. Permite a criação de contas e login seguro, além de uma página principal protegida para usuários logados. Essa página possibilita o envio de qualquer tipo de arquivo para o Supabase Storage, além de permitir a visualização e a exclusão desses arquivos.

<hr>

## O que este projeto faz?
- Criação de conta do usuário.
- Login com validação de dados.
- Criptografa a senha do usuário usando bcrypt.
- Valida a identidade do usuário com JWT.
- Upload de arquivos de qualquer tipo para o Supabase Storage.
- Permite visualizar arquivos enviados.
- Possibilita a exclusão de arquivos enviados.

<hr>

## Linguagens e ferramentas usadas:
### Front-End
- React
- Javascript
- styled-components

### Back-End
- Node.Js
- Express
- MongoDB
- Mongoose
- Supabase

### Versionamento e segurança
- Git
- Dotenv
- Bcrypt
- Jsonwebtoken

<hr>

## Como usar?
### Pré-requisitos
- NodeJS
- MongoDB Atlas
- Supabase

Clone o repositório e abra a pasta do projeto
```bash
git clone https://github.com/developerferreira/userauth.git
cd userauth
```

Instale as dependências
```bash
npm install
```

Configure um cluster no MongoDB Atlas e salve a URI para usá-la abaixo.
No Supabase, vá para a aba Storage e crie um bucket com o nome "files".

Abra a pasta `src` e crie um arquivo `.env` com as seguintes variáveis
```bash
URI=linkAqui
SECRET=seuSecret
PORT=3000 (opcional)
SUPABASE_URL=linkAqui
SUPABASE_SERVICEROLE_KEY=chaveAqui
```

### Iniciar Front-End:
Inicie o site usando o comando
```bash
npm run dev
```

### Iniciar Back-End:
Agora, para iniciar o servidor é necessário entrar na pasta `src` :
```bash
cd src
node server.js
```