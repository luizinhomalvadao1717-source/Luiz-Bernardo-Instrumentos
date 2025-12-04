import { nivel } from '../../../database/tables'
import {redirect} from "next/navigation";
import "../../css/cadastro.css"


async function EditaNivel(formData){
'use server'

const id = formData.get('id')
const nome = formData.get('nome')
const beneficios = formData.get('beneficios')
const validade = formData.get('validade')
const alvo = formData.get('alvo')

const niveis = await nivel.findByPk(id)
niveis.nome = nome
niveis.beneficios = beneficios
niveis.validade = validade
niveis.alvo = alvo

await niveis.save()
redirect ('/niveis')

}


async function TelaEditaNiveis({searchParams}){
const id = searchParams.id
const Nivel = await nivel.findByPk(id)
return (
<div>
<h1>Edição de Níveis</h1>
<form action={EditaNivel}> 
  
  <input type="hidden" name="id" defaultValue={Nivel.id}/>

    <label htmlFor="nome">Nome</label><br/>
<input type="text" name="nome" defaultValue={Nivel.nome}/><br/> 

<label htmlFor="beneficios">Benefícios</label><br/>
<input type="text" name="beneficios" defaultValue={Nivel.beneficios}/><br/> 

<label htmlFor="validade">Validade</label><br/>
<input type="date" name="validade" defaultValue={Nivel.validade}/><br/> 

<label htmlFor="alvo">Alvo</label><br/>
<input type="text" name="alvo" defaultValue={Nivel.alvo}/><br/> 




<button>Salvar</button>

</form>




</div>
)

}

export default TelaEditaNiveis