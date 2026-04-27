function errorHandler(err, _req, res, _next) {
  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal server error";
  const isServerError = statusCode >= 500;

  const logPayload = {
    message: err.message,
    statusCode,
    meta: err.meta || null,
    stack: err.stack,
    cause: err.cause
      ? {
          name: err.cause.name,
          message: err.cause.message,
          code: err.cause.code,
          details: err.cause.details,
          hint: err.cause.hint,
          stack: err.cause.stack,
        }
      : null,
  };

  if (isServerError) {
    console.error("Unhandled API error:", logPayload);
  } else {
    console.warn("Handled API error:", logPayload);
  }

  res.status(statusCode).json({
    success: false,
    message,
  });
}

module.exports = errorHandler;
