export class HttpError extends Error {
  constructor(status, message, details) {
    super(message)
    this.name = 'HttpError'
    this.status = status
    this.details = details
  }
}

export function notFoundHandler(req, res, next) {
  next(new HttpError(404, `Route not found: ${req.method} ${req.originalUrl}`))
}

export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error)

  const status = Number.isInteger(error.status) ? error.status : 500
  if (status >= 500) req.log?.error?.(error)
  res.status(status).json({
    success: false,
    error: {
      message: status >= 500 ? 'Internal server error' : error.message,
      ...(error.details ? { details: error.details } : {}),
    },
  })
}
