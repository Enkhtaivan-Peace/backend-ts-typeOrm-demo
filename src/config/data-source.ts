import 'reflect-metadata'
import { DataSource } from 'typeorm'
import { User } from '../entity/UserEntity/User'
import { Admin } from '../entity/AdminEntity/Admin'
export const AppDataSource = new DataSource({
    type: 'mysql',
    host: 'localhost',
    port: 3306,
    username: 'root',
    password: '',
    database: 'nextlevel',
    synchronize: true,
    logging: false,
    entities: [User, Admin],
    migrations: [],
    subscribers: []
})
