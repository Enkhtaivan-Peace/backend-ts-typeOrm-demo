import { NextFunction, Request, RequestHandler, Response } from 'express'
import createHttpError from 'http-errors'
import { AppDataSource } from '../../config/data-source'
import { Admin } from './Admin'
export const getAllAdmins: RequestHandler = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const admins = await AppDataSource.manager.find(Admin)
        res.json({
            message: 'success',
            data: admins
        })
    } catch (error) {
        throw createHttpError(404, error.message)
    }
}
