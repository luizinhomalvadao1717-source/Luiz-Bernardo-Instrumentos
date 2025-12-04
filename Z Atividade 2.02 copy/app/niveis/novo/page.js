import { nivel } from "../../../database/tables"
import {redirect} from "next/navigation";
 async function InsereNivel(formData) {
   'use server'
    const dados = {
nome: formData.get('nome'),
beneficios: formData.get('beneficios'),
validade: formData.get('validade'),
alvo: formData.get('alvo'),

    }
await nivel.create(dados)
redirect('/niveis')

}


function nivelnovo(){
return(
<form action={InsereNivel}> 
  
  
    <label htmlFor="nome">Nome</label><br/>
<input type="text" name="nome"/><br/> 

<label htmlFor="beneficios">Beneficios</label><br/>
<input type="text" name="beneficios"/><br/> 

<label htmlFor="validade">Validade</label><br/>
<input type="date" name="validade"/><br/> 

<label htmlFor="alvo">Alvo Da Promoção</label><br/>
<input type="text" name="alvo"/><br/> 




<button>Cadastrar Nivel</button>

</form>

)
}

export default nivelnovo