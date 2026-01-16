import axios from 'axios'

const API_BASE_URL = 'http://localhost:8000'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

// API Services
export const apiService = {
  // Health check
  healthCheck: () => api.get('/health'),

  // Configuration
  getLanguages: () => api.get('/v1/config/languages'),
  getTones: () => api.get('/v1/config/tones'),
  getVoices: () => api.get('/v1/config/voices'),
  getStyles: () => api.get('/v1/config/styles'),
  getAspectRatios: () => api.get('/v1/config/aspect-ratios'),
  getExamplePrompts: () => api.get('/v1/examples/prompts'),

  // Script generation
  generateScript: (data) => api.post('/v1/scripts/generate', data),

  // Audio generation
  generateAudio: (data) => api.post('/v1/audio/generate', data),

  // Visual generation
  generateVisual: (data) => api.post('/v1/visuals/generate', data),

  // Video creation
  createVideo: (data) => api.post('/v1/videos/create', data),

  // Workflow status
  getWorkflowStatus: (workflowId) => api.get(`/v1/workflow/status/${workflowId}`)
}

export default apiService