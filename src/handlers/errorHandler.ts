import { Express } from 'express'
import { errorHandler } from '../middleware/errorHandler'

export function handleErrors (app: Express) {
    app.use(errorHandler)

    process.on('unhandledRejection', error => {
        throw error
    })

    process.on('uncaughtException', error => {
        console.log('uncaughtException:', error)
    })

    process.on('uncaughtExceptionMonitor', error => {
        console.log('uncaughtExceptionMonitor: ', error)
    })
}
