import { filme } from "../../database/tables"
import { redirect } from "next/navigation"

async function deletarFilmes(formData) {
    'use server'
    const id = formData.get('id')
    const filmes = await filme.findByPk(id)
    await filmes.destroy()
    redirect('/filmes')
}



async function Filmes() {
    const filmes = await filme.findAll()
    return(
<>
<title>Filmes Da Loja</title>
<a href="/filmes/novo">Criar Filmes</a>
<h1>Filmes</h1>

<table border ="2">
<thead>
    <tr>
        <th>ID</th>
        <th>Título</th>
        <th>Descrição</th>
        <th>Ano</th>
    </tr>
</thead>

<tbody>

    {
filmes.map(function(flm){
return(
<tr key={(flm.id)}>
    <td>{flm.id}</td>
    <td>{flm.titulo}</td>
    <td>{flm.descricao}</td>
    <td>{flm.ano}</td>
    <td>
        <form action={deletarFilmes}>
            <input type = "hidder" name = "id" defaultValue = {flm.id}/>
            <button>Excluir</button>
        </form>
    </td>
</tr>



)
})

}
</tbody>

</table>




</>

    )
}

export default Filmes