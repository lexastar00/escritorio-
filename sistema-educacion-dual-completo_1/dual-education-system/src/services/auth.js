import api from './api';

export const authService = {
  async login(email, password) {
    // Simulación de login - en producción esto iría al backend
    return new Promise((resolve) => {
      setTimeout(() => {
        const mockUser = {
          id: '1',
          name: 'Admin Usuario',
          email: email,
          role: 'admin',
          institution: 'Instituto Tecnológico de México',
          permissions: ['all']
        };
        resolve({
          token: 'mock-jwt-token-' + Date.now(),
          user: mockUser
        });
      }, 1000);
    });
  },

  async register(userData) {
    // Simulación de registro
    return new Promise((resolve) => {
      setTimeout(() => {
        const newUser = {
          id: Date.now().toString(),
          ...userData,
          permissions: userData.role === 'admin' ? ['all'] : ['read', 'write']
        };
        resolve({
          token: 'mock-jwt-token-' + Date.now(),
          user: newUser
        });
      }, 1000);
    });
  },

  async validateToken(token) {
    // Simulación de validación de token
    return new Promise((resolve, reject) => {
      if (token && token.startsWith('mock-jwt-token')) {
        resolve({
          id: '1',
          name: 'Admin Usuario',
          email: 'admin@educaciondual.mx',
          role: 'admin',
          institution: 'Instituto Tecnológico de México',
          permissions: ['all']
        });
      } else {
        reject(new Error('Token inválido'));
      }
    });
  },

  async logout() {
    localStorage.removeItem('token');
    return true;
  },

  async updateProfile(data) {
    // Simulación de actualización de perfil
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          ...data,
          updated: true
        });
      }, 1000);
    });
  },

  async changePassword(oldPassword, newPassword) {
    // Simulación de cambio de contraseña
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (oldPassword === 'password123') {
          resolve({ success: true });
        } else {
          reject(new Error('Contraseña actual incorrecta'));
        }
      }, 1000);
    });
  }
};
