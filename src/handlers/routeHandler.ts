import { Express, Request, Response } from 'express'
import adminRoutes from '../entity/AdminEntity/AdminRoute'
import createHttpError from 'http-errors'

export function handleRoutes (app: Express) {
    app.get('/', (req: Request, res: Response) => {
        res.send('express ,typescript, typeorm, mysql')
    })
    app.use('/api/v1/admins', adminRoutes)
    app.use(() => {
        throw createHttpError(404, 'route олдсонгүй!')
    })
}
