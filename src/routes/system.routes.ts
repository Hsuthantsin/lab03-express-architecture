import { Router } from 'express';
import type { Request, Response, NextFunction } from 'express';
import { AppError } from '../types/item.types.js';
 
const router = Router();
 
router.get('/health', (_req: Request, res: Response) => {
  res.status(200).json({
    status: 'ok',
    uptimeSeconds: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});
 
router.get('/error-test', (_req: Request, _res: Response, next: NextFunction) => {
  next(new AppError('Demo server error', 500));
});
 
export default router;