import "../css/listagem.css"


import {categoria} from "../../database/tables"
import { redirect } from "next/navigation";

async function deletarCategoria(formData) {
 'use server'
 
    const id = formData.get('id')
    const categorias = await categoria.findByPk(id)
    await categorias.destroy ()
    redirect('/categorias')
}

async function Categorias(params) {
    const categorias = await categoria.findAll()
    return (
        <div>
            <title>Categorias de instrumentos</title>
           

            <h1>Tipos disponíveis</h1>
            <a href="/categorias/novo">Criar Categoria</a>
            <table >
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nome</th>
                        <th>Descrição</th>
                        <th>Indicação</th>
                        <th>Rendimento</th>
                        <th>Ações</th>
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
<td>
<form action = {'/categorias/edita'}>
    <input type = "hidden" name = "id" defaultValue = {ctg.id}/>
    <button>Editar</button>
    </form>
    
    
    
    
    <form action = {deletarCategoria}>
    <input type = "hidden" name = "id" defaultValue = {ctg.id}/>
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

export default Categorias