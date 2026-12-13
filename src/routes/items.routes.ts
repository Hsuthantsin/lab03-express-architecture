import { Router } from 'express';
import type { Request, Response, NextFunction } from 'express';
import { AppError, type Item } from '../types/item.types.js';
import {
  requireStudentHeader,
  validateNewItem,
} from '../middlewares/validator.middleware.js';
 
const router = Router();
 
const items: Item[] = [
  { id: 1, name: 'Wireless Mouse', price: 450 },
  { id: 2, name: 'USB-C Hub', price: 890 },
];
let nextId = 3;
 
router.get('/', (_req: Request, res: Response) => {
  res.status(200).json(items);
});
 
router.get('/:id', (req: Request, res: Response, next: NextFunction) => {
  const id = Number(req.params.id);
  const item = items.find((entry) => entry.id === id);
 
  if (!item) {
    return next(new AppError('Item not found', 404));
  }
 
  res.status(200).json(item);
});
 
router.post(
  '/',
  requireStudentHeader,
  validateNewItem,
  (req: Request, res: Response) => {
    const newItem: Item = {
      id: nextId++,
      name: req.body.name.trim(),
      price: req.body.price,
    };
    items.push(newItem);
    res.status(201).json(newItem);
  }
);
 
router.delete(
  '/:id',
  requireStudentHeader,
  (req: Request, res: Response, next: NextFunction) => {
    const id = Number(req.params.id);
    const index = items.findIndex((entry) => entry.id === id);
 
    if (index === -1) {
      return next(new AppError('Item not found', 404));
    }
 
    const [deleted] = items.splice(index, 1);
    res.status(200).json({ deleted });
  }
);
 
export default router;