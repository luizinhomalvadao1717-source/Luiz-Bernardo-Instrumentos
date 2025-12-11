import "../css/listagem.css"
import { marca} from "../../database/tables"
import { redirect } from "next/navigation";


async function deletarMarca(formData) {
    'use server'
    
       const id = formData.get('id')
       const marcas = await marca.findByPk(id)
       await marcas.destroy ()
redirect ('/marcas')
    }



async function Marcas(params) {
    const marcas = await marca.findAll()
    return (
        <div>
            <title>Marcas Colaboradoras</title>
            <h1>Colaboradores</h1>
            <a href="/marcas/novo">Criar Marca</a>

            

            <table border="2">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nome</th>
                        <th>Sede</th>
                        <th>Fornecedor</th>
                        <th>Custo Benefício</th>
                        <th>Ações</th>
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


<td>
<form action = {'/marcas/edita'}>
    <input type = "hidden" name = "id" defaultValue = {mrc.id}/>
    <button>Editar</button>
    </form>


    <form action = {deletarMarca}>
    <input type = "hidden" name = "id" defaultValue = {mrc.id}/>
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

export default Marcas