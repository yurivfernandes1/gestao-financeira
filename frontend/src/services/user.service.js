import api from './api';

const userService = {
  getAll: async () => {
    try {
      const response = await api.get('/access/users/');
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Erro ao buscar usuários' };
    }
  },

  getById: async (id) => {
    try {
      const response = await api.get(`/access/users/${id}/`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Erro ao buscar usuário' };
    }
  },

  create: async (userData) => {
    try {
      const response = await api.post('/access/users/', userData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Erro ao criar usuário' };
    }
  },

  update: async (id, userData) => {
    try {
      const response = await api.put(`/access/users/${id}/`, userData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Erro ao atualizar usuário' };
    }
  },

  delete: async (id) => {
    try {
      const response = await api.delete(`/access/users/${id}/`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Erro ao deletar usuário' };
    }
  },

  generatePassword: async (id) => {
    try {
      const response = await api.post(`/access/users/${id}/generate-password/`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Erro ao gerar senha' };
    }
  },
};

export default userService;
