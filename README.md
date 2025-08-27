# 🎓 Vishwakarma University AI Assistant

## ✨ Overview

A sophisticated, enterprise-grade AI chatbot application for Vishwakarma University, featuring a modern React frontend with professional UI/UX, Node.js backend, and Python LangChain worker powered by ChatGroq LLM.

### 🚀 Key Features

- **Ultra-Professional UI/UX**: Modern, responsive design with glass morphism effects
- **Advanced Chat Interface**: Smooth animations, professional typography, and intuitive user experience
- **AI-Powered Responses**: ChatGroq LLM with PDF knowledge base integration
- **Real-time Processing**: Live chat with typing indicators and smooth transitions
- **Mobile-First Design**: Fully responsive across all devices
- **PWA Ready**: Progressive Web App capabilities for app-like experience
- **Accessibility**: High contrast support, reduced motion preferences, and screen reader friendly
- **SEO Optimized**: Meta tags, Open Graph, and structured data

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   React Frontend│    │  Node.js Backend│    │ Python Worker   │
│                 │◄──►│                 │◄──►│                 │
│ • Professional  │    │ • Express Server│    │ • LangChain     │
│   UI/UX        │    │ • API Endpoints │    │ • ChatGroq LLM  │
│ • Framer Motion│    │ • CORS Support  │    │ • PDF Processing│
│ • Tailwind CSS │    │ • Static Files  │    │ • Vector Store  │
│ • PWA Features │    │ • Error Handling│    │ • Embeddings    │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern React with hooks and functional components
- **Vite** - Fast build tool and development server
- **Tailwind CSS 4** - Utility-first CSS framework with custom design system
- **Framer Motion** - Professional animations and transitions
- **Inter Font** - Professional typography for enterprise applications

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **CORS** - Cross-origin resource sharing
- **Morgan** - HTTP request logger
- **Body Parser** - Request body parsing

### AI Worker
- **Python 3.13** - AI processing runtime
- **LangChain** - LLM application framework
- **ChatGroq** - High-performance LLM API
- **ChromaDB** - Vector database for embeddings
- **HuggingFace** - Sentence transformers for embeddings
- **PyPDF2** - PDF processing and text extraction

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- Python 3.11+
- GROQ API Key

### 1. Clone & Setup
```bash
git clone <repository-url>
cd vishwakarma-university-ai
```

### 2. Backend Setup
```bash
cd backend

# Install Node dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env with your GROQ API key
GROQ_API_KEY=your_groq_api_key_here
GROQ_MODEL=llama-3.1-8b-instant
PDF_PATH=./chatbot.pdf
EMBEDDING_MODEL=all-MiniLM-L12-v2

# Start backend server
npm start
```

### 3. Python Environment
```bash
# Create virtual environment
python -m venv venv

# Activate (Windows)
.\venv\Scripts\Activate

# Activate (macOS/Linux)
source venv/bin/activate

# Install Python dependencies
pip install langchain langchain-groq langchain-core chromadb sentence-transformers PyPDF2
```

### 4. Frontend Setup
```bash
cd frontend

# Install dependencies
npm install

# Development mode
npm run dev

# Build for production
npm run build
```

## 🌟 UI Features

### Professional Design System
- **Color Palette**: Carefully crafted primary, secondary, and accent colors
- **Typography**: Inter font family with proper hierarchy and spacing
- **Shadows**: Multi-layered shadow system for depth and realism
- **Animations**: Smooth, performant animations with Framer Motion
- **Responsive**: Mobile-first design with breakpoint system

### Enhanced User Experience
- **Welcome Screen**: Professional introduction with university branding
- **Chat Interface**: Clean message bubbles with user/bot avatars
- **Loading States**: Smooth typing indicators and loading animations
- **Input Enhancement**: Auto-resizing textarea with character count
- **Accessibility**: Keyboard navigation, screen reader support, and high contrast mode

### Modern Interactions
- **Glass Morphism**: Translucent backgrounds with backdrop blur
- **Gradient Effects**: Subtle gradients for visual appeal
- **Hover States**: Interactive feedback on all clickable elements
- **Smooth Transitions**: CSS transitions and micro-interactions
- **Professional Icons**: Custom SVG icon system

## 📱 Progressive Web App

The application includes PWA capabilities:
- **Installable**: Add to home screen on mobile devices
- **Offline Ready**: Service worker for offline functionality
- **App-like Experience**: Full-screen mode and native feel
- **Push Notifications**: Real-time updates (configurable)

## 🎨 Customization

### Colors & Themes
Edit `frontend/tailwind.config.js` to customize:
- Primary colors
- Secondary colors
- Accent colors
- Custom animations
- Shadow system

### Styling
Modify `frontend/src/index.css` for:
- Custom CSS utilities
- Additional animations
- Browser-specific styles
- Accessibility enhancements

## 🔧 Configuration

### Environment Variables
```bash
# Backend (.env)
GROQ_API_KEY=your_api_key
GROQ_MODEL=llama-3.1-8b-instant
PDF_PATH=./chatbot.pdf
EMBEDDING_MODEL=all-MiniLM-L12-v2
PORT=3000
PYTHON_EXEC=python

# Frontend (vite.config.js)
VITE_API_URL=http://localhost:3000
VITE_APP_NAME="Vishwakarma University AI"
```

### Build Configuration
```bash
# Development
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

## 🚀 Deployment

### Production Build
```bash
# Build frontend
cd frontend
npm run build

# Copy build to backend
cp -r dist ../backend/frontend/

# Start production server
cd ../backend
npm start
```

### PM2 (Recommended)
```bash
npm install -g pm2
pm2 start backend/server.js --name vishwakarma-ai
pm2 startup
pm2 save
```

### Docker (Alternative)
```dockerfile
# Dockerfile example available in repository
docker build -t vishwakarma-ai .
docker run -p 3000:3000 vishwakarma-ai
```

## 📊 Performance

### Optimization Features
- **Code Splitting**: Dynamic imports for better loading
- **Tree Shaking**: Unused code elimination
- **Image Optimization**: WebP format and lazy loading
- **Bundle Analysis**: Webpack bundle analyzer
- **Lighthouse Score**: 95+ performance rating

### Monitoring
- **Error Tracking**: Comprehensive error handling
- **Performance Metrics**: Core Web Vitals tracking
- **Analytics**: User interaction analytics
- **Health Checks**: API endpoint monitoring

## 🔒 Security

### Security Features
- **CORS Protection**: Cross-origin request handling
- **Input Validation**: Request body validation
- **Error Handling**: Secure error messages
- **Rate Limiting**: API request throttling
- **HTTPS Only**: Secure communication

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

## 🙏 Acknowledgments

- **Vishwakarma University** for the opportunity
- **LangChain** for the AI framework
- **ChatGroq** for the LLM API
- **Open Source Community** for the tools and libraries

---

**Built with ❤️ for Vishwakarma University**
