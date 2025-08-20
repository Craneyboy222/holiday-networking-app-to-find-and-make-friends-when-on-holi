import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { verifyToken, isAdmin } from '../middleware/auth';
import { ProductService } from '../services/ProductService';
import { Logger } from '../utils/Logger';
import { ApiError } from '../utils/ApiError';

const router = express.Router();
const productService = new ProductService();

// Middleware for error handling
const handleErrors = (err: any, req: Request, res: Response, next: NextFunction) => {
  if (err instanceof ApiError) {
    Logger.error(err.message);
    return res.status(err.statusCode).json({ error: err.message });
  }
  Logger.error('Internal Server Error');
  res.status(500).json({ error: 'Internal Server Error' });
};

// Validation middleware
const validateProduct = [
  body('name').isString().notEmpty(),
  body('description').isString().optional(),
  body('price').isFloat({ gt: 0 }),
  body('stock').isInt({ min: 0 }),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];

// Create a new product
router.post('/', verifyToken, isAdmin, validateProduct, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const product = await productService.createProduct(req.body);
    res.status(201).json(product);
  } catch (err) {
    next(err);
  }
});

// Retrieve all products
router.get('/', verifyToken, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const products = await productService.getAllProducts();
    res.status(200).json(products);
  } catch (err) {
    next(err);
  }
});

// Retrieve a specific product by ID
router.get('/:id', verifyToken, param('id').isInt(), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const product = await productService.getProductById(parseInt(req.params.id));
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.status(200).json(product);
  } catch (err) {
    next(err);
  }
});

// Update a specific product by ID
router.put('/:id', verifyToken, isAdmin, param('id').isInt(), validateProduct, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const updatedProduct = await productService.updateProduct(parseInt(req.params.id), req.body);
    if (!updatedProduct) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.status(200).json(updatedProduct);
  } catch (err) {
    next(err);
  }
});

// Delete a specific product by ID
router.delete('/:id', verifyToken, isAdmin, param('id').isInt(), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const deleted = await productService.deleteProduct(parseInt(req.params.id));
    if (!deleted) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.status(200).json({ message: 'Product deleted successfully' });
  } catch (err) {
    next(err);
  }
});

// Apply error handling middleware
router.use(handleErrors);

export default router;
