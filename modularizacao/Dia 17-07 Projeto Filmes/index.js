import express from "express"

import { filme, ator, diretor } from "./database/tables.js"

const app = express()

app.use('/atores', async (req, res) => {
    const atores = await ator.findAll()
    res.json(atores)

})

app.use('/diretores', async (req, res) => {
    const diretores = await diretor.findAll()
    res.json(diretores)

})

app.use('/filmes', async (req, res) => {
    const filmes = await filme.findAll()
    res.json(filmes)


})

app.use('/', async function (req, res) {
    const ator1 = await ator.create({
        nome: 'Luiz',
        pais: 'Brasil'
    })


    await fil.setAtors([ator1, ator2])


    res.end('Rodou certinho no servidor!')
    
})
const ator2 = await ator.create({
    nome: 'Maria',
    pais: 'Brasil'
})

const dir = await diretor.create({
    nome: 'Flavio',
    nascimento: '04/10/2008'
})

const fil = await filme.create({
    titulo: 'Agogo',
    descricao: 'Terror',
    ano: 2007,
    DiretorId: dir.id
})



app.listen(80, () => {
    console.log("Escutando.......")

})