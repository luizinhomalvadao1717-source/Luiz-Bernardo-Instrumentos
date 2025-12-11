import "../css/listagem.css"

import { instrumento} from "../../database/tables"
import { redirect } from "next/navigation";


async function deletarInstrumento(formData) {
    'use server'
    
       const id = formData.get('id')
       const instrumentos = await instrumento.findByPk(id)
       await instrumentos.destroy ()
       redirect('/instrumentos')
   }






async function Instrumentos(params) {
    const instrumentos = await instrumento.findAll()
    return (
        <div>
            <title>Instrumentos do Catálogo</title>
            <h1>Instrumentos do Catálogo</h1>
            <a href="/instrumentos/novoinst">Adicionar Instrumento</a>


            <table border="2">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nome</th>
                        <th>Descricao</th>
                        <th>Tipo</th>
                        <th>Ações</th>
                    </tr>
                </thead>

                <tbody>

                    {
                        instrumentos.map(function(inst){
                            return (
                                <tr key={(inst.id)}>
                                    <td>{inst.id}</td>
                                    <td>{inst.nome}</td>
                                    <td>{inst.descricao}</td>
                                    <td>{inst.tipo}</td>
                                

<td>
<form action = {'/instrumentos/edita'}>
    <input type ="hidden" name ="id" defaultValue = {inst.id}/>
    <button>Editar</button>
    </form>


    <form action = {deletarInstrumento}>
    <input type = "hidden" name = "id" defaultValue = {inst.id}/>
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

export default Instrumentos