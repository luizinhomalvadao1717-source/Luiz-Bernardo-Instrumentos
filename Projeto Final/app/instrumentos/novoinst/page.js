import { instrumento } from "../../../database/tables"
import {redirect} from "next/navigation";
import "../../css/cadastro.css"



async function InsereInstrumento(formData) {
   'use server'
    const dados = {
nome: formData.get('nome'),
descricao: formData.get('descricao'),
tipo: formData.get('tipo'),

    }
await instrumento.create(dados)
redirect('/instrumentos')

}


function novoinstrumento(){
return(
<div>
<h1>Insira Os Dados Do Instrumento</h1><br/>
<form action={InsereInstrumento}> 
  
  
    <label htmlFor="nome">Nome</label><br/>
<input type="text" name="nome"/><br/> 

<label htmlFor="descricao">Descrição</label><br/>
<input type="text" name="descricao"/><br/> 

<label htmlFor="tipo">Tipo</label><br/>
<input type="text" name="tipo"/><br/> 


<button className='bt-classico
'>Cadastrar Instrumento</button>

</form>
</div>
)
}

export default novoinstrumento