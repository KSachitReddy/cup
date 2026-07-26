import { env } from '../config/env.js';

export function notFoundHandler(req, res) {
  res.status(404).json({ error: 'Not Found', path: req.originalUrl });
}

export function errorHandler(err, req, res, next) {
  const status = err.status ?? 500;
  const body = { error: err.message ?? 'Internal Server Error' };

  if (env.NODE_ENV === 'development') {
    body.stack = err.stack;
  }

  res.status(status).json(body);
}
