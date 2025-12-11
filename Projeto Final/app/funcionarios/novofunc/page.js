import { funcionario } from "../../../database/tables"
import {redirect} from "next/navigation";
import "../../css/cadastro.css"



async function InsereFuncionario(formData) {
   'use server'
    const dados = {
nome: formData.get('nome'),
cpf: formData.get('cpf'),
salario: formData.get('salario'),
endereco: formData.get('endereco'),
    }
await funcionario.create(dados)
redirect('/funcionarios')

}


function novofuncionario(){
return(
<div>
<h1>Insira Os Dados do Funcionário</h1><br/>
<form action={InsereFuncionario}> 
  
  
    <label htmlFor="nome">Nome</label><br/>
<input type="text" name="nome"/><br/> 

<label htmlFor="cpf">CPF</label><br/>
<input type="text" name="cpf"/><br/> 

<label htmlFor="salario">Salario</label><br/>
<input type="double" name="salario"/><br/> 

<label htmlFor="endereco">Endereço</label><br/>
<input type="text" name="endereco"/><br/> 


<button className='bt-classico
'>Cadastrar Funcionario</button>

</form>
</div>
)
}

export default novofuncionario