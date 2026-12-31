import { env } from '../config/env.js';
import { sendError } from '../utils/response.js';

export const notFoundHandler = (req, res) => {
  return sendError(res, 404, `Route ${req.originalUrl} tidak ditemukan.`);
};

export const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Terjadi kesalahan pada server.';
  const errors = err.errors || null;

  if (env.NODE_ENV === 'development') {
    console.error('[ERROR]', err);
  }

  return sendError(res, statusCode, message, errors);
};
