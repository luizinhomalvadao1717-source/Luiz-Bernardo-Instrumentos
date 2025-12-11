import "../css/listagem.css"
import { funcionario} from "../../database/tables"
import { redirect } from "next/navigation";


async function deletarFuncionario(formData) {
    'use server'
    
       const id = formData.get('id')
       const funcionarios = await funcionario.findByPk(id)
       await funcionarios.destroy ()
       redirect('/funcionarios')
   }






async function Funcionarios(params) {
    const funcionarios = await funcionario.findAll()
    return (
        <div>
            <title>Nossos Funcionários</title>
            <h1>Funcionários</h1>
            <a href="/funcionarios/novofunc">Adicionar Funcionário</a>


            <table border="2">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nome</th>
                        <th>CPF</th>
                        <th>Salário</th>
                        <th>Endereço</th>
                        <th>Ações</th>
                    </tr>
                </thead>

                <tbody>

                    {
                        funcionarios.map(function(func){
                            return (
                                <tr key={(func.id)}>
                                    <td>{func.id}</td>
                                    <td>{func.nome}</td>
                                    <td>{func.cpf}</td>
                                    <td>{func.salario}</td>
                                    <td>{func.endereco}</td>


<td>
<form action = {'/funcionarios/edita'}>
    <input type ="hidden" name ="id" defaultValue = {func.id}/>
    <button>Editar</button>
    </form>


    <form action = {deletarFuncionario}>
    <input type = "hidden" name = "id" defaultValue = {func.id}/>
    <button>Excluir</button>
    </form>

</td>
                                </tr>
                            )
                        })

                    }
                </tbody>

            </table>

        </div>

    )
}

export default Funcionarios