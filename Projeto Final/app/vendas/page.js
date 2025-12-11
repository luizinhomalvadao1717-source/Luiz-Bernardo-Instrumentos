import "../css/listagem.css"
import {venda} from "../../database/tables"
import { redirect } from "next/navigation";


async function deletarVenda(formData) {
    'use server'
    
       const id = formData.get('id')
       const vendas = await venda.findByPk(id)
       await vendas.destroy ()
redirect ('/vendas')
    }



async function Vendas(params) {
    const vendas = await venda.findAll()
    return (
        <div>
            <title>Vendas realizadas</title>
            <h1>Vendas feitas</h1>
            <a href="/vendas/novo">Adicionar Venda</a>

            

            <table border="2">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Data</th>
                        <th>Funcionário</th>
                        <th>Cliente</th>
                        <th>Cpf Do Cliente</th>
                        <th>Valor</th>
                        <th>Ações</th>
                      
                    </tr>
                </thead>

                <tbody>

                    {
                        vendas.map(function(vnd){
                            return (
                                <tr key={(vnd.id)}>
                                    <td>{vnd.id}</td>
                                    <td>{vnd.data}</td>
                                    <td>{vnd.funcionario}</td>
                                    <td>{vnd.cliente}</td>
                                    <td>{vnd.cpfcli}</td>
                                    <td>{vnd.valor}</td>



<td>
<form action = {'/vendas/edita'}>
    <input type = "hidden" name = "id" defaultValue = {vnd.id}/>
    <button>Editar</button>
    </form>


    <form action = {deletarVenda}>
    <input type = "hidden" name = "id" defaultValue = {vnd.id}/>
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

export default Vendas