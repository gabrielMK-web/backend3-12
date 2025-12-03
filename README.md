como testar:

1. Cadastro de usuário

POST http://localhost:3000/usuarios/cadastro

Body (json):

{
  "email": "teste@teste.com",
  "senha": "123456"
}


Resposta esperada:

{ "msg": "Usuário criado com sucesso" }

2. Login

POST http://localhost:3000/usuarios/login

Body (json):

{
  "email": "teste@teste.com",
  "senha": "123456"
}


Retorna um token 

Salve esse token para usar nas rotas privadas

3. Rotas privadas (CRUD de tópicos)

Autorize com o token

Criar tópico

POST http://localhost:3000/topicos

Body (json):

{
  "nome_topico": "Node.js",
  "area": "Backend",
  "status": "planejando"
}

Listar tópicos

GET http://localhost:3000/topicos

Retorna os tópicos do usuário logado.

Atualizar tópico

PUT http://localhost:3000/topicos/:id

Body (json):

{
  "status": "estudando"
}


Só funciona se o tópico pertencer ao usuário logado.

Deletar tópico

DELETE http://localhost:3000/topicos/:id

Só funciona se o tópico pertencer ao usuário logado.

4. Dashboard

GET http://localhost:3000/dashboard

Header: Authorization: Bearer <SEU_TOKEN>

Retorna um json com:

{
  "topicos_estudando": [...],
  "perfil_github": {...},
  "piada_chuck_norris": "..."
}

5. Testes de segurança

Tente acessar /topicos ou /dashboard sem token, deve retornar erro 401

Tente atualizar/deletar um tópico de outro usuário, deve retornar erro 403
