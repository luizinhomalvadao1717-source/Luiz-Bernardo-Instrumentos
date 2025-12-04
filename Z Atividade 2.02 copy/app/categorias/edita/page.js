import { categoria } from '../../../database/tables'
import {redirect} from "next/navigation";
import "../../css/cadastro.css"

async function EditaCat(formData){
'use server'

const id = formData.get('id')
const nome = formData.get('nome')
const descricao = formData.get('descricao')
const indicacao = formData.get('indicacao')
const rendimento = formData.get('rendimento')

const categorias = await categoria.findByPk(id)
categorias.nome = nome
categorias.descricao = descricao
categorias.indicacao = indicacao
categorias.rendimento = rendimento

await categorias.save()
redirect ('/categorias')

}


async function TelaEditaCat({searchParams}){
const id = searchParams.id
const Categoria = await categoria.findByPk(id)
return (
<div>
<h1>Edição de Categorias</h1>
<form action={EditaCat}> 
  
  <input type="hidden" name="id" defaultValue={Categoria.id}/>

    <label htmlFor="nome">Nome</label><br/>
<input type="text" name="nome" defaultValue={Categoria.nome}/><br/> 

<label htmlFor="descricao">Descrição</label><br/>
<input type="text" name="descricao" defaultValue={Categoria.descricao}/><br/> 

<label htmlFor="indicacao">Indicado Para</label><br/>
<input type="text" name="indicacao" defaultValue={Categoria.indicacao}/><br/> 

<label htmlFor="rendimento">Rendimento</label><br/>
<input type="double" name="rendimento" defaultValue={Categoria.rendimento}/><br/> 



<button>Salvar</button>

</form>









</div>
)

}

export default TelaEditaCat