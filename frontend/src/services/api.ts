import axios from 'axios';
import { fetchAuthSession } from 'aws-amplify/auth';
import type { MenuCategory, Patron, Order, CartItem, MenuItem, Blend } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_GATEWAY_URL;

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use(async (config) => {
  try {
    const session = await fetchAuthSession();
    const token = session.tokens?.idToken ?? session.tokens?.accessToken;
    if (token) config.headers.Authorization = 'Bearer ' + token.toString();
  } catch (error) {
    console.error('❌ Failed to get auth session:', error);
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const menuAPI = {
  getMenus: async () => {
    const response = await apiClient.get<{ categories: MenuCategory[]; blends: Blend[] | null }>('/menus');
    return response.data;
  },
  
  getMenuItems: async (): Promise<MenuItem[]> => {
    const response = await apiClient.get<{ items: MenuItem[] }>('/admin/menu-items');
    return response.data.items;
  },
  
  getCategories: async (): Promise<MenuCategory[]> => {
    const response = await apiClient.get<{ categories: MenuCategory[] }>('/admin/categories');
    return response.data.categories;
  },
  
  createMenuItem: async (item: Omit<MenuItem, 'id'>): Promise<MenuItem> => {
    const response = await apiClient.post<{ item: MenuItem }>('/admin/menu-items', item);
    return response.data.item;
  },
  
  updateMenuItem: async (id: string, item: Partial<MenuItem>): Promise<MenuItem> => {
    const response = await apiClient.patch<{ item: MenuItem }>(`/admin/menu-items/${id}`, item);
    return response.data.item;
  },
  
  deleteMenuItem: async (id: string): Promise<void> => {
    await apiClient.delete(`/admin/menu-items/${id}`);
  },
  
  createCategory: async (category: Omit<MenuCategory, 'id' | 'items'>): Promise<MenuCategory> => {
    console.log('🔄 Creating category:', category);
    console.log('📤 Request payload:', JSON.stringify(category, null, 2));
    
    try {
      const response = await apiClient.post<{ category: MenuCategory }>('/admin/categories', category);
      console.log('✅ Category creation successful:', response.data);
      return response.data.category;
    } catch (error) {
      console.error('❌ Category creation failed:', error);
      if (axios.isAxiosError(error)) {
        const axiosError = error;
        console.error('📋 Error details:', {
          status: axiosError.response?.status,
          statusText: axiosError.response?.statusText,
          data: axiosError.response?.data,
          headers: axiosError.response?.headers
        });
      }
      throw error;
    }
  },
  
  updateCategory: async (id: string, category: Partial<MenuCategory>): Promise<MenuCategory> => {
    console.log('🔄 Updating category:', { id, category });
    console.log('📤 Request payload:', JSON.stringify(category, null, 2));
    
    try {
      const response = await apiClient.patch<{ category: MenuCategory }>(`/admin/categories/${id}`, category);
      console.log('✅ Category update successful:', response.data);
      return response.data.category;
    } catch (error) {
      console.error('❌ Category update failed:', error);
      if (axios.isAxiosError(error)) {
        const axiosError = error;
        console.error('📋 Error details:', {
          status: axiosError.response?.status,
          statusText: axiosError.response?.statusText,
          data: axiosError.response?.data,
          headers: axiosError.response?.headers
        });
      }
      throw error;
    }
  },
  
  deleteCategory: async (id: string): Promise<void> => {
    await apiClient.delete(`/admin/categories/${id}`);
  },
};

export const blendAPI = {
  getBlends: async (): Promise<Blend[]> => {
    const response = await apiClient.get<{ blends: Blend[] }>('/admin/blends');
    return response.data.blends;
  },
  
  createBlend: async (blend: Omit<Blend, 'id'>): Promise<Blend> => {
    const response = await apiClient.post<{ blend: Blend }>('/admin/blends', blend);
    return response.data.blend;
  },
  
  updateBlend: async (id: string, blend: Partial<Blend>): Promise<Blend> => {
    const response = await apiClient.patch<{ blend: Blend }>(`/admin/blends/${id}`, blend);
    return response.data.blend;
  },
  
  deleteBlend: async (id: string): Promise<void> => {
    await apiClient.delete(`/admin/blends/${id}`);
  },
};

export const patronAPI = {
  getPatrons: async (): Promise<Patron[]> => {
    const response = await apiClient.get<{ patrons: Patron[] }>('/patrons');
    return response.data.patrons;
  },
  
  createPatron: async (input: Pick<Patron, 'name' | 'portrait'>): Promise<Patron> => {
    const response = await apiClient.post<{ patron: Patron }>('/patrons', input);
    return response.data.patron;
  },
  
  updatePatron: async (patronId: string, input: Pick<Patron, 'name' | 'portrait'>): Promise<Patron> => {
    const response = await apiClient.patch<{ patron: Patron }>(`/patrons/${patronId}`, input);
    return response.data.patron;
  },
};

export const orderAPI = {
  getOrders: async (patronId?: string): Promise<Order[]> => {
    const params = patronId ? { patronId } : {};
    const response = await apiClient.get<{ orders: Order[] }>('/orders', { params });
    return response.data.orders;
  },
  
  createOrder: async (patronId: string, items: CartItem[]): Promise<Order> => {
    const orderItems = items.map((item) => ({
      menuId: item.menuId,
      quantity: item.quantity,
      remarks: item.remarks || '',
      blendId: item.blendId || '',
      blendName: item.blendName || '',
    }));
    
    const response = await apiClient.post<{ order: Order }>('/orders', {
      patronId,
      items: orderItems,
    });
    return response.data.order;
  },
};

export const adminAPI = {
  resetUserData: async (tenantId: string): Promise<void> => {
    await apiClient.post('/admin/reset', { tenantId });
  },
  
  resetAllOrders: async (): Promise<{ message: string; deletedCount: number }> => {
    const response = await apiClient.post('/admin/reset-all');
    return response.data;
  },
};