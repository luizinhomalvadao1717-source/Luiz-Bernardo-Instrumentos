import { marca } from '../../../database/tables'
import {redirect} from "next/navigation";
import "../../css/cadastro.css"

async function EditaMarca(formData){
'use server'

const id = formData.get('id')
const nome = formData.get('nome')
const sede = formData.get('sede')
const endfornecedor = formData.get('endfornecedor')
const custobeneficio = formData.get('endereco')

const marcas = await marca.findByPk(id)
marcas.nome = nome
marcas.sede = sede
marcas.endfornecedor = endfornecedor
marcas.custobeneficio = custobeneficio

await marcas.save()
redirect ('/marcas')

}


async function TelaEditaMarca({searchParams}){
const id = searchParams.id
const Marca = await marca.findByPk(id)
return (
<div>
<h1>Edição de Marcas</h1>
<form action={EditaMarca}> 
  
  <input type="hidden" name="id" defaultValue={Marca.id}/>

    <label htmlFor="nome">Nome</label><br/>
<input type="text" name="nome" defaultValue={Marca.nome}/><br/> 

<label htmlFor="sede">Sede</label><br/>
<input type="text" name="sede" defaultValue={Marca.sede}/><br/> 

<label htmlFor="endfornecedor">Endereço</label><br/>
<input type="text" name="endfornecedor" defaultValue={Marca.endfornecedor}/><br/> 

<label htmlFor="custobeneficio">Custo</label><br/>
<input type="double" name="custobeneficio" defaultValue={Marca.custobeneficio}/><br/> 




<button>Salvar</button>

</form>




</div>
)

}

export default TelaEditaMarca