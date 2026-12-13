import type { Request, Response, NextFunction } from 'express';
import { AppError } from '../types/item.types.js';
 
export function requireStudentHeader(
  req: Request,
  _res: Response,
  next: NextFunction
): void {
  const rawHeader = req.header('x-student-id');
  const studentId = typeof rawHeader === 'string' ? rawHeader.trim() : '';
 
  if (!studentId) {
    return next(new AppError('Missing or empty x-student-id header', 401));
  }
 
  next();
}
 
export function validateNewItem(
  req: Request,
  _res: Response,
  next: NextFunction
): void {
  const { name, price } = req.body ?? {};
 
  if (typeof name !== 'string' || name.trim().length < 2) {
    return next(
      new AppError('Invalid item name: must be a string with at least 2 characters', 400)
    );
  }
 
  if (
    typeof price !== 'number' ||
    Number.isNaN(price) ||
    !Number.isFinite(price) ||
    price <= 0
  ) {
    return next(
      new AppError('Invalid item price: must be a positive number greater than 0', 400)
    );
  }
 
  next();
}