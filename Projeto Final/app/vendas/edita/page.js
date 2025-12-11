import { venda } from '../../../database/tables'
import {redirect} from "next/navigation";
import "../../css/cadastro.css"

async function EditaVenda(formData){
'use server'

const id = formData.get('id')
const data = formData.get('data')
const funcionario = formData.get('funcionario')
const cliente = formData.get('cliente')
const cpfcli = formData.get('cpfcli')
const valor = formData.get('valor')

const vendas = await venda.findByPk(id)
vendas.data = data
vendas.funcionario = funcionario
vendas.cliente = cliente
vendas.cpfcli = cpfcli
vendas.valor = valor



await vendas.save()
redirect ('/vendas')

}


async function TelaEditaVenda({searchParams}){
const id = searchParams.id
const Venda = await venda.findByPk(id)
return (
<div>
<h1>Edição de Vendas</h1>
<form action={EditaVenda}> 
  
  <input type="hidden" name="id" defaultValue={Venda.id}/>

    <label htmlFor="data">Data</label><br/>
<input type="text" name="data" defaultValue={Venda.data}/><br/> 

<label htmlFor="funcionario">Funcionário Responsável</label><br/>
<input type="text" name="funcionario" defaultValue={Venda.funcionario}/><br/> 

<label htmlFor="cliente">Cliente</label><br/>
<input type="text" name="cliente" defaultValue={Venda.cliente}/><br/> 

<label htmlFor="cpfcli">CPF do Cliente</label><br/>
<input type="text" name="cpfcli" defaultValue={Venda.cpfcli}/><br/> 

<label htmlFor="valor">Valor Da Venda</label><br/>
<input type="text" name="valor" defaultValue={Venda.valor}/><br/> 







<button>Salvar</button>

</form>




</div>
)

}

export default TelaEditaVenda