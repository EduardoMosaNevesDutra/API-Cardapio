const express = require('express')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const router = express.Router()

const usuarios = []

router.post('/registro', async (req, res) => {
  const { nome, email, senha } = req.body

  if (!nome || !email || !senha) {
    return res.status(400).json({ erro: 'Preencha todos os campos' })
  }

  const existe = usuarios.find(u => u.email === email)
  if (existe) {
    return res.status(400).json({ erro: 'Email já cadastrado' })
  }

  const senhaCriptografada = await bcrypt.hash(senha, 10)
  const usuario = { id: usuarios.length + 1, nome, email, senha: senhaCriptografada }
  usuarios.push(usuario)

  res.status(201).json({ mensagem: 'Usuário criado com sucesso!', id: usuario.id })
})

router.post('/login', async (req, res) => {
  const { email, senha } = req.body

  const usuario = usuarios.find(u => u.email === email)
  if (!usuario) {
    return res.status(400).json({ erro: 'Email ou senha incorretos' })
  }

  const senhaCorreta = await bcrypt.compare(senha, usuario.senha)
  if (!senhaCorreta) {
    return res.status(400).json({ erro: 'Email ou senha incorretos' })
  }

  const token = jwt.sign(
    { id: usuario.id, nome: usuario.nome },
    process.env.JWT_SECRET,
    { expiresIn: '1d' }
  )

  res.json({ mensagem: 'Login realizado!', token })
})

module.exports = router
