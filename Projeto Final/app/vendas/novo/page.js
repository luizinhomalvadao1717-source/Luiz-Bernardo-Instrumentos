import { venda } from "../../../database/tables"
import {redirect} from "next/navigation";
import "../../css/cadastro.css"

async function InsereVenda(formData) {
   'use server'
    const dados = {
data: formData.get('data'),
funcionario: formData.get ('funcionario'),
cliente: formData.get ('cliente'),
cpfcli: formData.get ('cpfcli'),
valor: formData.get ('valor'),

    }
await venda.create(dados)
redirect('/vendas')

}


function vendanova(){
return(
<div>
<h1>Insrira Os Dados Da Venda</h1><br/>
<form action={InsereVenda}> 
  
  
    <label htmlFor="data">Data</label><br/>
<input type="text" name="data"/><br/> 

<label htmlFor="funcionario">Funcionario</label><br/>
<input type="text" name="funcionario"/><br/> 

<label htmlFor="cliente">Cliente</label><br/>
<input type="text" name="cliente"/><br/> 

<label htmlFor="cpfcli">CPF do Cliente</label><br/>
<input type="text" name="cpfcli"/><br/> 

<label htmlFor="valor">Valor Da Venda </label><br/>
<input type="text" name="valor"/><br/> 

<button>Adicionar Venda</button>

</form>
</div>
)
}

export default vendanova