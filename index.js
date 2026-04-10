import express from 'express'
import { declaracaovariaveis } from './ex1.js'
import { operadoresaritmeticos } from './ex2.js'
import { operadoresrelacionais } from './ex3.js'
import { operadoreslogicos } from './ex4.js'
import { idades } from './ex5.js'
import { mesDoAno } from './ex6.js'
import { tabuada } from './ex7.js'
import { mostrarCPF } from './ex8.js'

const app = express()

app.get('/ex1', (req, res) => {
   res.send(declaracaovariaveis())
})

app.get('/ex2', (req, res) => {
   res.send(operadoresaritmeticos())
})

app.get('/ex3', (req, res) => {
   res.send(operadoresrelacionais(5, 5))
})

app.get('/ex4', (req, res) => {
   res.send(operadoreslogicos(18, "sim"))
})

app.get('/ex5', (req, res) => {
   res.send(idades(17))
})

app.get('/ex6', (req, res) => {
   res.send(mesDoAno(5))
})

app.get('/ex7', (req, res) => {
   res.send(tabuada(5))
})

app.get('/ex8', (req, res) => {
   res.send(mostrarCPF("12345678900"))
})

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
})