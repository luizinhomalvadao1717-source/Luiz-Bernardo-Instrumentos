import express from "express"

import {instrumento, marca, categoria, venda, funcionario, nivel } from "./database/tables.js"

const app = express()

app.use('/instrumento', async (req, res) => {
    const instrumentos = await instrumento.findAll()
    res.json(instrumentos)

})

app.use('/marca', async (req, res) => {
    const marcas = await marca.findAll()
    res.json(marcas)

})

app.use('/categoria', async (req, res) => {
    const categorias = await categoria.findAll()
    res.json(categorias)
})

app.use('/venda', async (req, res) => {
    const vendas = await venda.findAll()
    res.json(vendas)
})

app.use('/funcionario', async (req, res) => {
    const funcionarios = await funcionario.findAll()
    res.json(funcionarios)
})

app.use('/nivel', async (req, res) => {
    const niveis = await nivel.findAll()
    res.json(niveis)
})



app.use('/', async function (req, res) {
    const marca1 = await marca.create({
        nome: 'Yamaha',
        sede: 'Berlim - Alemanha'
    })

    

const categoria1 = await categoria.create({
    nome: 'Percurssão',
    descricao: 'Instrumentos de batuque: Bateria, Pandeiros e etc...'
})

const instrumento1 = await instrumento.create({
    nome: 'Flavio',
    tipo: 1,
    descricao: 'Instrumento infanto-Juvenil',
    categoriumId: categoria1.id,
    marcaId: marca1.id
    
})

const venda1 = await venda.create({
    horario: '07/31/2025',
    instrumento: instrumento1.id
})


const nivel1 = await nivel.create({
    nome: 'Prata',
    beneficios: 'Comissão de 9% a cada venda'
})

const funcionario1 = await funcionario.create({
    nome: 'Célio',
    cpf: '123.456.789-10',
    salario: 2333,
    nivel: nivel1.id
})

res.end('Rodou certinho no servidor!')

})

app.listen(80, () => {
    console.log("Escutando.......")

})