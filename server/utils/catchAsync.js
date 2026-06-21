/**
 * Wraps an async route/controller so rejected promises are forwarded to
 * Express's error-handling middleware instead of needing try/catch in
 * every controller.
 */
const catchAsync = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = catchAsync;
