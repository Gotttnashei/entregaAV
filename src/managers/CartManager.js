import { promises as fs } from 'fs';
import { v4 as uuidv4 } from 'uuid';
import ProductManager from './ProductManager.js';

const path = './src/data/carts.json';
const productManager = new ProductManager();

export default class CartManager {
  async getCarts() {
    const data = await fs.readFile(path, 'utf-8');
    return JSON.parse(data);
  }

  async getCartById(id) {
    const carts = await this.getCarts();
    return carts.find(c => c.id === id);
  }

  async createCart() {
    const carts = await this.getCarts();
    const newCart = { id: uuidv4(), products: [] };
    carts.push(newCart);
    await fs.writeFile(path, JSON.stringify(carts, null, 2));
    return newCart;
  }

  async addProductToCart(cid, pid) {
    const carts = await this.getCarts();
    const cartIndex = carts.findIndex(c => c.id === cid);
    if (cartIndex === -1) return null;

    const product = await productManager.getProductById(pid);
    if (!product) return { error: 'Producto no encontrado' };

    const cart = carts[cartIndex];
    const prodIndex = cart.products.findIndex(p => p.product === pid);

    if (prodIndex !== -1) {
      cart.products[prodIndex].quantity += 1;
    } else {
      cart.products.push({ product: pid, quantity: 1 });
    }

    await fs.writeFile(path, JSON.stringify(carts, null, 2));
    return cart;
  }
}
