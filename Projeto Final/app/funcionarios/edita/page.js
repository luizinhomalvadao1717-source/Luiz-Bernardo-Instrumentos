import { funcionario } from '../../../database/tables'
import { redirect } from "next/navigation";
import "../../css/cadastro.css"

async function EditaFunc(formData) {
  'use server'
  const id = formData.get('id')
  const nome = formData.get('nome')
  const cpf = formData.get('cpf')
  const salario = formData.get('salario')
  const endereco = formData.get('endereco')
  const funcionarios = await funcionario.findByPk(id)
  funcionarios.nome = nome
  funcionarios.cpf = cpf
  funcionarios.salario = salario
  funcionarios.endereco = endereco

  await funcionarios.save()
  redirect('/funcionarios')

}
async function TelaEditaFunc({searchParams}) {
  const id = searchParams.id
  const Funcionario = await funcionario.findByPk(id)
  return (
    <div>
      <h1>Edição de Funcionários</h1>
      <form action={EditaFunc}>

        <input type="hidden" name="id" defaultValue={Funcionario.id} />

        <label htmlFor="nome">Nome</label><br />
        <input type="text" name="nome" defaultValue={Funcionario.nome} /><br />

        <label htmlFor="cpf">CPF</label><br />
        <input type="text" name="cpf" defaultValue={Funcionario.descricao} /><br />

        <label htmlFor="salario">Salário</label><br />
        <input type="double" name="salario" defaultValue={Funcionario.indicacao} /><br />

        <label htmlFor="endereco">Endereço</label><br />
        <input type="text" name="endereco" defaultValue={Funcionario.rendimento} /><br />

        <button>Salvar</button>
      </form>

    </div>
  )

}

export default TelaEditaFunc