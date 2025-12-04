import { nivel} from "../../database/tables"
async function Niveis(params) {
    const niveis = await nivel.findAll()
    return (
        <>
            <title>Níveis de Funcionários e Clientes</title>
            <a href="/niveis/novo">Criar Nivel</a>

            <h1>Colaboradores</h1>

            <table border="2">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nome</th>
                        <th>Beneficios</th>
                        <th>Validade</th>
                        <th>Alvo</th>

                    </tr>
                </thead>

                <tbody>

                    {
                        niveis.map(function(nvl){
                            return (
                                <tr key={(nvl.id)}>
                                    <td>{nvl.id}</td>
                                    <td>{nvl.nome}</td>
                                    <td>{nvl.beneficios}</td>
                                    <td>{nvl.validade}</td>
                                    <td>{nvl.alvo}</td>

                                </tr>
                            )
                        })

                    }
                </tbody>

            </table>

        </>

    )
}

export default Niveis