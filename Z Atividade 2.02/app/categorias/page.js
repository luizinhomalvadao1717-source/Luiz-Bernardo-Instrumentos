import {categoria} from "../../database/tables"
async function Categorias(params) {
    const categorias = await categoria.findAll()
    return (
        <>
            <title>Categorias de instrumentos</title>
            <a href="/categorias/novo">Criar Categoria</a>

            <h1>Tipos disponíveis</h1>

            <table border="2">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nome</th>
                        <th>Descrição</th>
                        <th>Indicação</th>
                        <th>Rendimento</th>

                    </tr>
                </thead>

                <tbody>

                    {
                        categorias.map(function(ctg){
                            return (
                                <tr key={(ctg.id)}>
                                    <td>{ctg.id}</td>
                                    <td>{ctg.nome}</td>
                                    <td>{ctg.descricao}</td>
                                    <td>{ctg.indicacao}</td>
                                    <td>{ctg.rendimento}</td>

                                </tr>
                            )
                        })

                    }
                </tbody>

            </table>

        </>

    )
}

export default Categorias