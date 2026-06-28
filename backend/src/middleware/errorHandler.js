export const notFound = (req, res) => {
  res.status(404).json({ error: `Route ${req.method} ${req.path} not found` })
}

export const errorHandler = (err, req, res, next) => {
  console.error(`[ERROR] ${err.message}`, err.stack)
  const status = err.status || err.statusCode || 500
  res.status(status).json({
    error: err.message || 'Internal server error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  })
}
