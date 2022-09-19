import { ErrorRequestHandler } from 'express'

export const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
    console.log(
        `алдаа гарлаа : ${err.message} - статус код: ${err.statusCode}`.bgRed
    )
    if (res.headersSent) return next(err)

    res.status(err.statusCode || 500).json({
        message:
      err.message ||
      `ямар алдаа гэдгийг мэдэхгүй ( unknown error ): ${err.statusCode}`
    })
}
