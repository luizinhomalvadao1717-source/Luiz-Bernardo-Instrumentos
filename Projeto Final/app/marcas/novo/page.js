import { marca } from "../../../database/tables"
import {redirect} from "next/navigation";
import "../../css/cadastro.css"

async function InsereMarca(formData) {
   'use server'
    const dados = {
nome: formData.get('nome'),
sede: formData.get('sede'),
endfornecedor: formData.get('endfornecedor'),
custobeneficio: formData.get('custobeneficio')
    }
await marca.create(dados)
redirect('/marcas')

}


function marcanova(){
return(
<div>
<h1>Insira  Os Dados Das Marcas</h1><br/>
<form action={InsereMarca}> 
  
  
    <label htmlFor="nome">Nome</label><br/>
<input type="text" name="nome"/><br/> 

<label htmlFor="sede">Sede</label><br/>
<input type="text" name="sede"/><br/> 


<label htmlFor="endfornecedor">Fornecedor</label><br/>
<input type="text" name="endfornecedor"/><br/> 


<label htmlFor="custobenefico">Custo Benefício</label><br/>
<input type="double" name="custobeneficio"/><br/> 




<button>Cadastrar Marca</button>

</form>
</div>
)
}

export default marcanova