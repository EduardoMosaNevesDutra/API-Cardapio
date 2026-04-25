# 🍽️ API Cardápio

API REST completa para gerenciamento de cardápio de restaurante, com autenticação JWT.

## Tecnologias
- Node.js + Express
- JWT (autenticação)
- Bcrypt (criptografia de senhas)

## Rotas

### Autenticação
| Método | Rota | Descrição |
|--------|------|-----------|
| POST | /auth/registro | Criar usuário |
| POST | /auth/login | Login e geração de token |

### Produtos
| Método | Rota | Descrição |
|--------|------|-----------|
| GET | /produtos | Listar todos |
| GET | /produtos/:id | Buscar por ID |
| POST | /produtos | Criar (autenticado) |
| PUT | /produtos/:id | Editar (autenticado) |
| DELETE | /produtos/:id | Deletar (autenticado) |

## Como rodar
```bash
npm install
npm run dev
```
