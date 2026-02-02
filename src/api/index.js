// src/api/index.js - VERSION AVEC FILTRAGE CLIENT
import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:3001',
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const taskAPI = {
  // Nouvelle méthode : récupère toutes les tâches puis filtre côté client
  getTasks: async (userId, page = 1, limit = 5, search = '') => {
    try {
      // Étape 1: Récupérer toutes les tâches de l'utilisateur
      const allTasksUrl = `/tasks?userId=${userId}`;
      console.log('📥 Récupération de toutes les tâches:', allTasksUrl);
      
      const response = await API.get(allTasksUrl);
      let tasks = response.data;
      
      // Étape 2: Filtrage côté client si recherche
      if (search && search.trim() !== '') {
        const searchTerm = search.trim().toLowerCase();
        console.log('🔍 Filtrage avec terme:', searchTerm);
        
        tasks = tasks.filter(task => 
          task.title.toLowerCase().includes(searchTerm) ||
          (task.description && task.description.toLowerCase().includes(searchTerm))
        );
        
        console.log(`📊 ${tasks.length} tâches après filtrage`);
      }
      
      // Étape 3: Pagination côté client
      const startIndex = (page - 1) * limit;
      const endIndex = startIndex + limit;
      const paginatedTasks = tasks.slice(startIndex, endIndex);
      
      // Retourner un objet similaire à l'API axios
      return {
        data: paginatedTasks,
        headers: {
          'x-total-count': tasks.length.toString()
        }
      };
      
    } catch (error) {
      console.error('❌ Erreur dans getTasks:', error);
      throw error;
    }
  },
  
  // Autres méthodes inchangées
  getTask: (id) => API.get(`/tasks/${id}`),
  
  createTask: (task) => {
    console.log('➕ Création tâche:', task);
    return API.post('/tasks', task);
  },
  
  updateTask: (id, task) => {
    console.log('✏️ Mise à jour tâche', id, ':', task);
    return API.put(`/tasks/${id}`, task);
  },
  
  deleteTask: (id) => {
    console.log('🗑️ Suppression tâche:', id);
    return API.delete(`/tasks/${id}`);
  },
};

export default API;