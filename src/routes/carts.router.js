import { Router } from 'express';
import CartManager from '../managers/CartManager.js';

const router = Router();
const manager = new CartManager();

router.post('/', async (req, res) => {
  const cart = await manager.createCart();
  res.status(201).json(cart);
});

router.get('/:cid', async (req, res) => {
  const cart = await manager.getCartById(req.params.cid);
  res.json(cart);
});

router.post('/:cid/product/:pid', async (req, res) => {
  const result = await manager.addProductToCart(req.params.cid, req.params.pid);
  res.json(result);
});

export default router;
