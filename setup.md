# 🚀 Quick Setup Guide - Vishwakarma University AI Assistant

## ⚡ 5-Minute Setup

### 1. Prerequisites Check
```bash
# Check Node.js version (18+ required)
node --version

# Check Python version (3.11+ required)
python --version

# Check npm version
npm --version
```

### 2. One-Command Setup
```bash
# Clone and setup (if not already done)
git clone <your-repo-url>
cd vishwakarma-university-ai

# Install all dependencies
npm run setup
```

### 3. Environment Configuration
```bash
# Copy configuration example
cp backend/config.example.js backend/config.js

# Edit with your GROQ API key
# Open backend/config.js and update GROQ_API_KEY
```

### 4. Start the Application
```bash
# Terminal 1: Start backend
cd backend
npm start

# Terminal 2: Start frontend
cd frontend
npm run dev
```

### 5. Access the Application
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3000
- **Health Check**: http://localhost:3000/api/health

## 🔧 Detailed Setup

### Backend Setup
```bash
cd backend

# Install dependencies
npm install

# Create Python virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
.\venv\Scripts\Activate
# macOS/Linux:
source venv/bin/activate

# Install Python dependencies
pip install langchain langchain-groq langchain-core chromadb sentence-transformers PyPDF2

# Place your PDF file
# Copy chatbot.pdf to backend/ directory

# Start server
npm start
```

### Frontend Setup
```bash
cd frontend

# Install dependencies
npm install

# Development mode
npm run dev

# Build for production
npm run build
```

## 🌟 What's New in the Enhanced UI

### ✨ Professional Design Features
- **Modern Glass Morphism**: Translucent backgrounds with backdrop blur
- **Professional Color Palette**: Carefully crafted primary, secondary, and accent colors
- **Enhanced Typography**: Inter font family with proper hierarchy
- **Smooth Animations**: Framer Motion powered transitions and micro-interactions
- **Responsive Design**: Mobile-first approach with breakpoint system

### 🎯 Enhanced User Experience
- **Welcome Screen**: Professional introduction with university branding
- **Improved Chat Interface**: Clean message bubbles with user/bot avatars
- **Loading States**: Smooth typing indicators and loading animations
- **Input Enhancement**: Auto-resizing textarea with character count
- **Professional Icons**: Custom SVG icon system

### 📱 Progressive Web App
- **Installable**: Add to home screen on mobile devices
- **Offline Ready**: Service worker for offline functionality
- **App-like Experience**: Full-screen mode and native feel

### ♿ Accessibility Features
- **High Contrast Mode**: Support for high contrast preferences
- **Reduced Motion**: Respects user motion preferences
- **Keyboard Navigation**: Full keyboard support
- **Screen Reader**: Optimized for assistive technologies

## 🎨 Customization Options

### Colors & Themes
Edit `frontend/tailwind.config.js`:
```javascript
colors: {
  primary: {
    500: '#your-primary-color',
    600: '#your-primary-dark',
  },
  secondary: {
    500: '#your-secondary-color',
  }
}
```

### Typography
The app uses Inter font by default. To change:
1. Update `frontend/src/index.css`
2. Replace Google Fonts import
3. Update font-family in Tailwind config

### Animations
Customize animations in `frontend/tailwind.config.js`:
```javascript
animation: {
  'custom-bounce': 'customBounce 2s infinite',
},
keyframes: {
  customBounce: {
    '0%, 100%': { transform: 'translateY(0)' },
    '50%': { transform: 'translateY(-10px)' },
  }
}
```

## 🚀 Production Deployment

### Quick Production Build
```bash
# Build frontend
cd frontend
npm run build

# Copy to backend
cp -r dist ../backend/frontend/

# Start production server
cd ../backend
npm start
```

### PM2 Production Manager
```bash
# Install PM2 globally
npm install -g pm2

# Start application
pm2 start backend/server.js --name vishwakarma-ai

# Setup startup script
pm2 startup
pm2 save
```

### Environment Variables for Production
```bash
# Create .env file
NODE_ENV=production
PORT=3000
GROQ_API_KEY=your_production_key
GROQ_MODEL=llama-3.1-8b-instant
PDF_PATH=./chatbot.pdf
```

## 🔍 Troubleshooting

### Common Issues

#### Frontend Build Errors
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Clear Tailwind cache
npm run build -- --force
```

#### Backend Connection Issues
```bash
# Check if Python worker is running
ps aux | grep python

# Check backend logs
tail -f backend/logs/app.log

# Verify environment variables
echo $GROQ_API_KEY
```

#### PDF Processing Issues
```bash
# Check PDF file exists
ls -la backend/chatbot.pdf

# Verify Python dependencies
pip list | grep -E "(langchain|chromadb|sentence-transformers)"

# Check Python version compatibility
python --version
```

### Performance Optimization
```bash
# Enable production mode
NODE_ENV=production

# Optimize Python worker
export PYTHONOPTIMIZE=1

# Monitor memory usage
pm2 monit
```

## 📊 Monitoring & Analytics

### Health Checks
- **API Health**: `GET /api/health`
- **Worker Status**: Check backend logs for "worker ready"
- **Memory Usage**: Monitor with PM2 or system tools

### Performance Metrics
- **Response Time**: Monitor API response times
- **Memory Usage**: Track Python worker memory consumption
- **Error Rates**: Monitor error logs and response codes

## 🆘 Getting Help

### Support Channels
1. **GitHub Issues**: Create detailed issue reports
2. **Documentation**: Check README.md and setup guides
3. **Community**: Join developer discussions
4. **Direct Contact**: Reach out to the development team

### Issue Reporting Template
```markdown
**Environment:**
- OS: [Windows/macOS/Linux]
- Node.js: [version]
- Python: [version]
- Browser: [if applicable]

**Issue Description:**
[Detailed description of the problem]

**Steps to Reproduce:**
1. [Step 1]
2. [Step 2]
3. [Step 3]

**Expected vs Actual:**
[What you expected vs what happened]

**Logs/Errors:**
[Any error messages or logs]
```

---

**🎉 You're all set! Enjoy your professional AI assistant!**
