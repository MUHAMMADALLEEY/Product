import { Product } from "../models/Product.js";

export const productService = {
  async getAllProducts(query = {}) {
    // optional filters, for example category or name search
    const filter = {};
    if (query.category) filter.category = query.category;
    if (query.name) filter.name = { $regex: query.name, $options: "i" };

    return Product.find(filter).sort({ createdAt: -1 });
  },

  async getProductById(id) {
    return Product.findById(id);
  },

  async createProduct(data) {
    // minimal validation
    const { name, price, category, stock, description } = data;
    if (!name || price == null || !category || stock == null) {
      throw new Error("name, price, category, stock are required");
    }
    const doc = new Product({ name, price, category, stock, description });
    return doc.save();
  },

  async updateProduct(id, data) {
    return Product.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  },

  async deleteProduct(id) {
    return Product.findByIdAndDelete(id);
  }
};
