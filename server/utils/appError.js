/**
 * Standardized operational error. Anything thrown as AppError is treated as
 * a "known" failure (bad input, missing resource) and sent to the client
 * with its own message; everything else is treated as a bug and masked.
 */
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = AppError;
