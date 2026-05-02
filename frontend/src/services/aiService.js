import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL ? `${import.meta.env.VITE_API_URL}/ai` : '/api/ai';

const aiService = {
  enhanceText: async (type, text, context = '') => {
    const token = localStorage.getItem('token');
    
    if (!token) {
      throw 'Please log in to use AI enhancement';
    }

    try {
      const response = await axios.post(`${API_URL}/enhance`, 
        { type, text, context },
        { 
          headers: { 
            'x-auth-token': token 
          } 
        }
      );
      return response.data.enhancedText;
    } catch (error) {
      console.error('AI Service Error:', error);
      throw error.response?.data?.message || 'AI Enhancement failed';
    }
  }
};

export default aiService;
