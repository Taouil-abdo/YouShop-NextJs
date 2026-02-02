import api from '@/lib/api';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  categoryId?: string;
  category?: Category;
}

export interface Category {
  id: string;
  name: string;
  description?: string;
}

export const productService = {
  getProducts: async (categoryId?: string): Promise<Product[]> => {
    const response = await api.get('/catalog/products', {
      params: categoryId ? { categoryId } : {}
    });
    return response.data;
  },

  getProduct: async (id: string): Promise<Product> => {
    const response = await api.get(`/catalog/products/${id}`);
    return response.data;
  },

  createProduct: async (product: Omit<Product, 'id'>): Promise<Product> => {
    const response = await api.post('/catalog/products', product);
    return response.data;
  },

  updateProduct: async (id: string, product: Partial<Product>): Promise<Product> => {
    const response = await api.put(`/catalog/products/${id}`, product);
    return response.data;
  },

  getCategories: async (): Promise<Category[]> => {
    const response = await api.get('/catalog/categories');
    return response.data;
  }
};