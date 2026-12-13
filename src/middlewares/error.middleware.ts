import type { Request, Response, NextFunction } from 'express';
import { AppError } from '../types/item.types.js';
 
export function globalErrorHandler(
  err: Error,
  req: Request,
  res: Response,
  _next: NextFunction
): void {
  const isAppError = err instanceof AppError;
  const statusCode = isAppError ? err.statusCode : 500;
  const message = isAppError ? err.message : 'Internal Server Error';
 
  res.status(statusCode).json({
    status: 'error',
    statusCode,
    message,
    path: req.originalUrl,
    timestamp: new Date().toISOString(),
  });
}