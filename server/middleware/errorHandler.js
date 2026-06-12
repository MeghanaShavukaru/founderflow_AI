export function errorHandler(error, _req, res, _next) {
  if (error.name === "ZodError") {
    return res.status(400).json({
      message: error.errors?.[0]?.message || "Invalid request"
    });
  }

  const status = error.status || 500;
  res.status(status).json({
    message: error.message || "Unexpected server error"
  });
}
