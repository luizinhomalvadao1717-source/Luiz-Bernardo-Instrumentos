import { DataTypes } from "sequelize";
import mysql from "./mysql.js";

const filme = mysql.define('filme', {
    titulo: DataTypes.STRING,
    descricao: DataTypes.TEXT,
    ano: DataTypes.SMALLINT
})

const ator = mysql.define('ator', {
    nome: DataTypes.STRING,
    pais: DataTypes.STRING
})

const diretor = mysql.define('diretor', {
    nome: DataTypes.STRING,
    nascimento: DataTypes.DATEONLY
})
filme.belongsTo(diretor)
diretor.hasMany(filme)
filme.belongsToMany(ator, { through: 'Filme_Ator' })
ator.belongsToMany(filme, { through: 'Filme_Ator' })

mysql.sync()

export { filme, ator, diretor }

