import { funcionario} from "../../database/tables"
async function Funcionarios(params) {
    const funcionarios = await funcionario.findAll()
    return (
        <>
            <title>Nossos Funcionários</title>
            <a href="/funcionarios/novofunc">Adicionar Funcionário</a>


            <table border="2">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nome</th>
                        <th>CPF</th>
                        <th>Salário</th>
                        <th>Endereço</th>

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

                                </tr>
                            )
                        })

                    }
                </tbody>

            </table>

        </>

    )
}

export default Funcionarios