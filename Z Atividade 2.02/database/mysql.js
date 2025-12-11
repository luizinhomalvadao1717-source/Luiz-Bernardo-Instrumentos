import { Sequelize } from "sequelize"
import mysql2 from 'mysql2'

const mysql = new Sequelize({
    dialect: 'postgres',
    dialectModule: pg,
    host: 'localhost',
    port: '3306',
    database: 'vel',
    username: 'root',
    password: 'root'
})

export default mysql