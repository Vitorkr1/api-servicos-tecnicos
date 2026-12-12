# API de Serviços Técnicos

API REST desenvolvida para o gerenciamento de serviços de assistência técnica, utilizando Node.js, Express e MySQL, com arquitetura MVC.

## Tecnologias utilizadas

- Node.js
- Express.js
- JavaScript
- MySQL
- MySQL2
- Dotenv
- Git e GitHub
- Postman

## Funcionalidades

- Cadastro de serviços.
- Listagem de serviços.
- Busca por ID.
- Atualização de serviços.
- Exclusão de serviços.
- Filtros dinâmicos por cliente e status.
- Validação de dados e parâmetros.
- Consultas SQL parametrizadas.
- Tratamento de erros HTTP.
- Funções de validação reutilizáveis.

## Arquitetura

O projeto utiliza o padrão MVC, com separação de responsabilidades entre Models, Controllers e Routes.

As funções auxiliares de validação são centralizadas no diretório `utils`, seguindo o princípio DRY (Don't Repeat Yourself).

## Endpoints

| Método | Rota | Descrição |
|---|---|---|
| GET | /servicos | Listar serviços |
| GET | /servicos/:id | Buscar serviço |
| POST | /servicos | Cadastrar serviço |
| PUT | /servicos/:id | Atualizar serviço |
| DELETE | /servicos/:id | Excluir serviço |
| GET | /servicos?cliente=Vitor | Filtrar por cliente |
| GET | /servicos?status=pendente | Filtrar por status |

## Como executar

1. Clone o repositório.
2. Instale as dependências com `npm ci`.
3. Importe o arquivo `database.sql` no MySQL.
4. Crie um arquivo `.env` com base no `.env.example`.
5. Configure suas credenciais do banco de dados.
6. Execute `npm run dev`.

A API estará disponível em `http://localhost:3000`, considerando a porta padrão.

## Exemplo de cadastro

Método: POST /servicos

```json
{
    "cliente": "Vitor",
    "descricao": "Manutenção de computador",
    "valor": 150,
    "status": "pendente"
}
```

## Boas práticas aplicadas

- Separação de responsabilidades.
- Arquitetura MVC.
- Princípio DRY.
- Prevenção de SQL Injection por parametrização.
- Programação assíncrona com async/await.
- Variáveis de ambiente.
- Validação de entradas.
- Tratamento de exceções.

## Testes

As operações CRUD e os filtros dinâmicos foram testados manualmente utilizando o Postman.

## Autor

**Vitor Guilherme**

Desenvolvedor Backend | Estudante de Engenharia de Software e Análise e Desenvolvimento de Sistemas.

- GitHub: https://github.com/Vitorkr1
- Instagram: https://www.instagram.com/vitorkr.dev