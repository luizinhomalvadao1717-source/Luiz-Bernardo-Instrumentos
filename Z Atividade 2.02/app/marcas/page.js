import { marca} from "../../database/tables"
async function Marcas(params) {
    const marcas = await marca.findAll()
    return (
        <>
            <title>Marcas Colaboradoras</title>
            <a href="/marcas/novo">Criar Marca</a>

            <h1>Colaboradores</h1>

            <table border="2">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nome</th>
                        <th>Sede</th>
                        <th>Fornecedor</th>
                        <th>Custo Benefício</th>

                    </tr>
                </thead>

                <tbody>

                    {
                        marcas.map(function(mrc){
                            return (
                                <tr key={(mrc.id)}>
                                    <td>{mrc.id}</td>
                                    <td>{mrc.nome}</td>
                                    <td>{mrc.sede}</td>
                                    <td>{mrc.endfornecedor}</td>
                                    <td>{mrc.custobeneficio}</td>

                                </tr>
                            )
                        })

                    }
                </tbody>

            </table>

        </>

    )
}

export default Marcas