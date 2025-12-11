import "../css/listagem.css"
import { nivel} from "../../database/tables"
import { redirect } from "next/navigation";


async function deletarNivel(formData) {
    'use server'
       const id = formData.get('id')
       const niveis = await nivel.findByPk(id)
       await niveis.destroy ()
     redirect ('/niveis')
    }




async function Niveis(params) {
    const niveis = await nivel.findAll()
    return (
        <div>
            <title>Níveis de Funcionários e Clientes</title>
    

            <h1>Níveis de Clientes/Atuação</h1>
            <a href="/niveis/novo">Criar Nivel</a>
            <table border="2">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nome</th>
                        <th>Beneficios</th>
                        <th>Validade</th>
                        <th>Alvo</th>
                        <th>Ações</th>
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
                                    <td>
<form action = {'/niveis/edita'}>
    <input type = "hidden" name = "id" defaultValue = {nvl.id}/>
    <button>Editar</button>
    </form>



    <form action = {deletarNivel}>
    <input type = "hidden" name = "id" defaultValue = {nvl.id}/>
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

export default Niveis