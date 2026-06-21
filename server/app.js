const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const compression = require('compression');
const mongoSanitize = require('express-mongo-sanitize');
const rateLimit = require('express-rate-limit');

const routes = require('./routes');
const AppError = require('./utils/appError');
const globalErrorHandler = require('./middleware/errorHandler');

const app = express();

// --- Security & infra middleware -------------------------------------------
app.use(helmet());
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || '*',
  })
);
app.use(compression()); // gzip responses, matters once payloads include many products

if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

const limiter = rateLimit({
  windowMs: Number(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000,
  max: Number(process.env.RATE_LIMIT_MAX) || 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: 'Too many requests from this IP, please try again later.',
});
app.use('/api', limiter);

// --- Body parsing & sanitization -------------------------------------------
app.use(express.json({ limit: '10kb' })); // small cap: this is a catalog API, not a file upload endpoint
app.use(mongoSanitize()); // strips $ and . operators from req.body/query/params to block NoSQL injection

// --- Routes ------------------------------------------------------------------
app.get('/health', (req, res) => res.status(200).json({ status: 'ok', uptime: process.uptime() }));
app.use('/api/v1', routes);

app.all('*', (req, res, next) => {
  next(new AppError(`Cannot find ${req.originalUrl} on this server`, 404));
});

app.use(globalErrorHandler);

module.exports = app;
