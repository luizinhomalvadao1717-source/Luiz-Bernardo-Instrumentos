import { categoria } from "../../../database/tables"
import {redirect} from "next/navigation";
import "../../css/cadastro.css" 
async function InsereCat(formData) {
   'use server'
    const dados = {
nome: formData.get('nome'),
descricao: formData.get('descricao'),
indicacao: formData.get('indicacao'),
rendimento: formData.get('rendimento')
    }
await categoria.create(dados)
redirect('/categorias')

}


function novacat(){
return(

<div>
<h1>Insira Os Dados Da Categoria</h1> <br/>
<form action={InsereCat}> 
  
  
    <label htmlFor="nome">Nome</label><br/>
<input type="text" name="nome"/><br/> 

<label htmlFor="dsecricao">Descrição</label><br/>
<input type="text" name="descricao"/><br/> 

<label htmlFor="indicacao">Indicado Para</label><br/>
<input type="text" name="indicacao"/><br/> 

<label htmlFor="rendimento">Rendimento</label><br/>
<input type="double" name="rendimento"/><br/> 




<button>Cadastrar Categoria</button>

</form>
</div>
)
}

export default novacat