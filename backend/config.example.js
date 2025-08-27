// Vishwakarma University AI Assistant - Configuration Example
// Copy this file to config.js and update with your values

module.exports = {
  // GROQ API Configuration
  GROQ_API_KEY: 'your_groq_api_key_here',
  GROQ_MODEL: 'llama-3.1-8b-instant',
  
  // PDF Configuration
  PDF_PATH: './chatbot.pdf',
  
  // Embedding Model Configuration
  EMBEDDING_MODEL: 'all-MiniLM-L12-v2',
  
  // Server Configuration
  PORT: process.env.PORT || 3000,
  NODE_ENV: process.env.NODE_ENV || 'development',
  
  // Python Configuration
  PYTHON_EXEC: process.env.PYTHON_EXEC || 'python',
  
  // Optional: Advanced Configuration
  LOG_LEVEL: process.env.LOG_LEVEL || 'info',
  CORS_ORIGIN: process.env.CORS_ORIGIN || 'http://localhost:5173',
  REQUEST_TIMEOUT: process.env.REQUEST_TIMEOUT || 120000,
  
  // Security Configuration
  RATE_LIMIT_WINDOW: 15 * 60 * 1000, // 15 minutes
  RATE_LIMIT_MAX: 100, // requests per window
  
  // AI Configuration
  MAX_TOKENS: 4096,
  TEMPERATURE: 0.7,
  TOP_P: 0.9,
  
  // Vector Store Configuration
  CHUNK_SIZE: 1000,
  CHUNK_OVERLAP: 100,
  SEARCH_K: 3
};
