const express = require('express')
const authMiddleware = require('../middleware/auth')
const router = express.Router()

let produtos = [
  { id: 1, nome: 'X-Burguer', preco: 25.90, categoria: 'Lanches', disponivel: true },
  { id: 2, nome: 'Frango Grelhado', preco: 32.00, categoria: 'Pratos', disponivel: true },
  { id: 3, nome: 'Suco de Laranja', preco: 8.50, categoria: 'Bebidas', disponivel: true },
  { id: 4, nome: 'Pudim', preco: 12.00, categoria: 'Sobremesas', disponivel: true },
]

router.get('/', (req, res) => {
  res.json(produtos)
})

router.get('/:id', (req, res) => {
  const produto = produtos.find(p => p.id === parseInt(req.params.id))
  if (!produto) return res.status(404).json({ erro: 'Produto não encontrado' })
  res.json(produto)
})

router.post('/', authMiddleware, (req, res) => {
  const { nome, preco, categoria } = req.body
  if (!nome || !preco || !categoria) {
    return res.status(400).json({ erro: 'Preencha todos os campos' })
  }
  const produto = { id: produtos.length + 1, nome, preco, categoria, disponivel: true }
  produtos.push(produto)
  res.status(201).json(produto)
})

router.put('/:id', authMiddleware, (req, res) => {
  const index = produtos.findIndex(p => p.id === parseInt(req.params.id))
  if (index === -1) return res.status(404).json({ erro: 'Produto não encontrado' })
  produtos[index] = { ...produtos[index], ...req.body }
  res.json(produtos[index])
})

router.delete('/:id', authMiddleware, (req, res) => {
  const index = produtos.findIndex(p => p.id === parseInt(req.params.id))
  if (index === -1) return res.status(404).json({ erro: 'Produto não encontrado' })
  produtos.splice(index, 1)
  res.json({ mensagem: 'Produto deletado com sucesso' })
})

module.exports = router
