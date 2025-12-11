import { instrumento } from '../../../database/tables'
import { redirect } from "next/navigation";
import "../../css/cadastro.css"

async function EditaInst(formData) {
  'use server'
  const id = formData.get('id')
  const nome = formData.get('nome')
  const descricao = formData.get('descricao')
  const tipo = formData.get('tipo')

  const instrumentos = await instrumento.findByPk(id)
instrumentos.nome = nome
 instrumentos.descricao = descricao
  instrumentos.tipo = tipo
 


  await instrumentos.save()
  redirect('/instrumentos')

}
async function TelaEditaInst({searchParams}) {
  const id = searchParams.id
  const Instrumento = await instrumento.findByPk(id)
  return (
    <div>
      <h1>Edição de Instrumentos</h1>
      <form action={EditaInst}>

        <input type="hidden" name="id" defaultValue={Instrumento.id} />

        <label htmlFor="nome">Nome</label><br />
        <input type="text" name="nome" defaultValue={Instrumento.nome} /><br />

        <label htmlFor="descricao">Descrição</label><br />
        <input type="text" name="funcionario" defaultValue={Instrumento.descricao} /><br />
        
        <label htmlFor="tipo">Tipo</label><br />
        <input type="double" name="valor" defaultValue={Instrumento.tipo} /><br />


   

        <button>Salvar</button>
      </form>

    </div>
  )

}

export default TelaEditaInst