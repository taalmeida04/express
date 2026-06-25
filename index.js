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



app.get('/ex1/:nome/:idade', (req, res) => {
    let { nome, idade } = req.params
    res.send(declaracaovariaveis(nome, idade))
})


app.get('/ex3/:a/:b', (req, res) => {
    let { a, b } = req.params
    res.send(operadoresrelacionais(Number(a), Number(b)))
})


app.get('/ex5/:idade', (req, res) => {
    let { idade } = req.params
    res.send(idades(Number(idade)))
})

app.get('/ex6/:mes', (req, res) => {
    let { mes } = req.params
    res.send(mesDoAno(Number(mes)))
})




app.get('/ex2', (req, res) => {

    let produto = Number(req.query.produto)
    let quantidade = Number(req.query.quantidade)
    let desconto = Number(req.query.desconto)

    let resultado = (produto * quantidade) - desconto

    res.send("O valor final é: R$ " + resultado)
})


app.get('/ex4', (req, res) => {

    let idade = Number(req.query.idade)
    let convite = req.query.convite

    res.send(operadoreslogicos(idade, convite))
})

app.get('/ex7', (req, res) => {

    let numero = Number(req.query.numero)

    res.send(tabuada(numero))
})

app.get('/ex8', (req, res) => {

    let cpf = req.query.cpf

    res.send(mostrarCPF(cpf))
})

app.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000")
})