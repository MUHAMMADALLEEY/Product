import { productService } from "../Services/ProductService.js";

const productController = {
  async getAllProducts(req, res) {
    try {
      const items = await productService.getAllProducts(req.query);
      res.status(200).json(items);
    } catch (e) {
      res.status(500).json({ message: e.message });
    }
  },

  async getProductById(req, res) {
    try {
      const item = await productService.getProductById(req.params.id);
      if (!item) return res.status(404).json({ message: "Product not found" });
      res.status(200).json(item);
    } catch (e) {
      res.status(500).json({ message: e.message });
    }
  },

  async createProduct(req, res) {
    try {
      const created = await productService.createProduct(req.body);
      res.status(201).json(created);
    } catch (e) {
      res.status(400).json({ message: e.message });
    }
  },

  async updateProduct(req, res) {
    try {
      const updated = await productService.updateProduct(req.params.id, req.body);
      if (!updated) return res.status(404).json({ message: "Product not found" });
      res.status(200).json(updated);
    } catch (e) {
      res.status(400).json({ message: e.message });
    }
  },

  async deleteProduct(req, res) {
    try {
      const deleted = await productService.deleteProduct(req.params.id);
      if (!deleted) return res.status(404).json({ message: "Product not found" });
      res.status(200).json({ message: "Product deleted successfully" });
    } catch (e) {
      res.status(500).json({ message: e.message });
    }
  }
};

export default productController;
