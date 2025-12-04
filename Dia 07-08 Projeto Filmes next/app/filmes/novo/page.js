import { filme } from "../../../database/tables"
import {redirect} from "next/navigation";
 async function InsereFilme(formData) {
   'use server'
    const dados = {
titulo: formData.get('titulo'),
descricao: formData.get('descricao'),
ano: formData.get('ano') 
    }
await filme.create(dados)
redirect('/filmes')

}


function telanovofilme(){
return(
<form action={InsereFilme}> 
  
  
    <label htmlFor="titulo">Título</label><br/>
<input type="text" name="titulo"/><br/> 

<label htmlFor="descricao">Descrição</label><br/>
<input type="text" name="descricao"/><br/> 

<label htmlFor="ano">Ano</label><br/>
<input type="text" name="ano"/><br/>

<button>Cadastrar</button>

</form>

)
}

export default telanovofilme