import { novafuncao } from "./funcao1.js"
import funcao2 from "./funcao2.js"
import funcao3 from "./funcao3.js"
import funcao4 from "./funcao4.js"
import express from "express"

novafuncao ()
funcao2 ()
funcao3()
console.log (funcao4 ())




const app = express(
)
app.use('/',(req, res) =>{
res.end ('Olha oq tá acontecendo')
})
app.listen(80, () => {
console.log ('Escutando...')

})