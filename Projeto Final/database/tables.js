import { DataTypes } from "sequelize";
import mysql from "./mysql.js";

const instrumento = mysql.define('instrumento', {
    nome: DataTypes.STRING,
    descricao: DataTypes.TEXT,
    tipo: DataTypes.TEXT
})

const marca = mysql.define('marca', {
    nome: DataTypes.STRING,
    sede: DataTypes.STRING,
    endfornecedor: DataTypes.STRING,
custobeneficio: DataTypes.DOUBLE
})

const categoria = mysql.define('categoria', {
    nome: DataTypes.STRING,
    descricao: DataTypes.TEXT,
    indicacao: DataTypes.STRING,
    rendimento: DataTypes.DOUBLE
})

const venda = mysql.define('venda', {
    data: DataTypes.TEXT, 
    funcionario: DataTypes.TEXT, 
    cliente: DataTypes.TEXT,
    cpfcli: DataTypes.STRING,
    valor: DataTypes.DOUBLE
})
const funcionario = mysql.define('funcionário', {
    nome: DataTypes.STRING,
    cpf: DataTypes.STRING,
    salario: DataTypes.DOUBLE,
    endereco: DataTypes.STRING
})
const nivel = mysql.define('nivel', {
    nome: DataTypes.STRING,
    beneficios: DataTypes.STRING,
    validade: DataTypes.DATE,
    alvo: DataTypes.STRING
})


instrumento.belongsTo(marca)
marca.hasMany(instrumento)

categoria.hasMany(instrumento)
instrumento.belongsTo(categoria)

venda.belongsToMany(instrumento, {through: 'Venda_Instrumento'})
instrumento.belongsToMany(venda, {through: 'Venda_Instrumento'})

venda.belongsTo(funcionario)
funcionario.hasMany(venda)

funcionario.belongsTo(nivel)
nivel.hasMany(funcionario)

mysql.sync()

export { instrumento, marca, categoria, venda, funcionario, nivel }