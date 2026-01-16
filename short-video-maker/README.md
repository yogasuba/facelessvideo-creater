# 🎬 Short Video Maker

An AI-powered full-stack application for creating automated short videos with customizable scripts, voiceovers, visuals, and social media integration.

## 📋 Project Overview

**Short Video Maker** automates the entire short video creation pipeline:
- 📝 **Script Generation** - AI-powered script writing with tone and language options
- 🎤 **Voice Generation** - Choose from 10+ professional voices
- 🎨 **Visual Generation** - Create images in 6 different art styles
- 🎥 **Video Creation** - Compile scripts, audio, and visuals into final videos
- 📱 **Social Media** - Post directly to multiple platforms
- 📦 **Batch Processing** - Create multiple videos in one workflow

---

## 🚀 Quick Start

### Backend Setup
```bash
cd backend
pip install -r requirements.txt
python main.py
```
Backend runs on: **http://localhost:8000**

### Frontend Setup
```bash
cd frontend
python server.py
```
Frontend runs on: **http://localhost:3000**

---

## 📚 API Endpoints

### Configuration Endpoints
Get available options for video creation:

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/v1/config/languages` | GET | Get supported languages |
| `/v1/config/tones` | GET | Get available tones (neutral, formal, casual, enthusiastic, professional) |
| `/v1/config/voices` | GET | Get 10 available voice options |
| `/v1/config/styles` | GET | Get 6 art styles (Default, Pixar, Anime, Comic, LEGO, Cinematic) |
| `/v1/config/aspect-ratios` | GET | Get supported aspect ratios (9:16, 16:9, 1:1) |

### Script Generation
```
POST /v1/scripts/generate
```
**Purpose:** Generate video scripts with AI

**Request Body:**
```json
{
  "prompt": "Create a video about AI",
  "output_language": "English",
  "tone": "enthusiastic",
  "num_scenes": 10,
  "pace": "quick"
}
```

**Response:** Script with multiple scenes and descriptions

---

### Audio/Voice Generation
```
POST /v1/audio/generate
```
**Purpose:** Convert text to speech with selected voice

**Request Body:**
```json
{
  "text": "Welcome to the video",
  "voice": "radiant_girl"
}
```

**Response:** Audio file information and status

---

### Visual/Image Generation
```
POST /v1/visuals/generate
```
**Purpose:** Generate images based on prompts and style

**Request Body:**
```json
{
  "prompt": "A futuristic city",
  "style": "cinematic",
  "aspect_ratio": "9:16",
  "num_images": 10
}
```

**Response:** Generated image URLs and IDs

```
GET /v1/visuals/status/{visual_id}
```
**Purpose:** Check status of visual generation task

---

### Video Creation
```
POST /v1/videos/create
```
**Purpose:** Compile script, audio, and visuals into a final video

**Request Body:**
```json
{
  "script_id": "script_123",
  "audio_id": "audio_456",
  "visual_ids": ["visual_1", "visual_2"],
  "output_format": "mp4",
  "quality": "1080p"
}
```

**Response:** Video file with download URL

```
GET /v1/videos/{video_id}/status
```
**Purpose:** Track video creation progress

```
GET /v1/videos/download/{video_id}
```
**Purpose:** Download the final video file

---

### Social Media Integration
```
POST /v1/social/post
```
**Purpose:** Post created video to social platforms

**Request Body:**
```json
{
  "video_id": "video_123",
  "platforms": ["tiktok", "instagram", "youtube"],
  "caption": "Check out my new video!",
  "hashtags": ["ai", "viral", "shorts"]
}
```

```
GET /v1/social/auth/{platform}
```
**Purpose:** Get authorization status for social platforms

---

### Batch Projects
```
POST /v1/projects/batch
```
**Purpose:** Create multiple videos in a batch

**Request Body:**
```json
{
  "project_name": "My Campaign",
  "videos": [
    {
      "prompt": "Video 1 prompt",
      "voice": "radiant_girl",
      "style": "pixar_art"
    },
    {
      "prompt": "Video 2 prompt",
      "voice": "magnetic_man",
      "style": "anime"
    }
  ]
}
```

```
GET /v1/projects/{project_id}
```
**Purpose:** Get status and details of batch project

---

## 🔧 Configuration

### Available Voices (10 Options)
- 🎤 Radiant Girl - Bright and cheerful
- 🎤 Magnetic Man - Deep and captivating
- 🎤 Compelling Lady - Persuasive and engaging
- 🎤 Expressive Narrator - Dynamic storytelling
- 🎤 Trustworthy Man - Reliable and credible
- 🎤 Graceful Lady - Elegant and refined
- 🎤 Aussie Bloke - Friendly Australian
- 🎤 Whispering Girl - Soft and intimate
- 🎤 Diligent Man - Hardworking and focused
- 🎤 Gentle Man - Soft-spoken and kind

### Available Styles (6 Options)
- 🎨 Default - Standard realistic
- 🎨 Pixar Art - 3D animated
- 🎨 Anime - Japanese animation
- 🎨 Comic - Comic book style
- 🎨 LEGO - Blocky animation
- 🎨 Cinematic - Movie-like

### Available Tones (5 Options)
- 📢 Neutral - Balanced and objective
- 📢 Formal - Professional and structured
- 📢 Casual - Relaxed and conversational
- 📢 Enthusiastic - Energetic and excited
- 📢 Professional - Business-like and polished

### Supported Languages
English, Spanish, French, German, Chinese, Japanese, Korean, Hindi, Arabic, Portuguese

---

## 📖 API Documentation

Full interactive API documentation available at:
```
http://localhost:8000/docs
```

---

## 🔑 Authentication

All API endpoints accept an optional `X-API-Key` header:
```bash
curl -H "X-API-Key: your-api-key" http://localhost:8000/v1/config/voices
```

You can use any value for the X-API-Key header in development mode.

---

## 📁 Project Structure

```
short-video-maker/
├── backend/                    # Python FastAPI Backend
│   ├── main.py                # Main API application
│   ├── requirements.txt        # Python dependencies
│   ├── .env                   # Environment variables
│   └── README.md              # Backend documentation
├── frontend/                   # Frontend Application
│   ├── index.html             # Main HTML file
│   ├── server.py              # Python HTTP server
│   ├── package.json           # Node dependencies
│   ├── public/                # Static assets
│   └── src/                   # React components
└── README.md                  # This file
```

---

## 🛠️ Installation & Setup
```bash
# Backend setup
cd backend
pip install -r requirements.txt
python main.py

# Frontend setup (in another terminal)
cd frontend
python server.py
```

---

## 📝 Usage Example

### Step 1: Generate a Script
```bash
curl -X POST "http://localhost:8000/v1/scripts/generate" \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "Create a motivational video about success",
    "output_language": "English",
    "tone": "enthusiastic",
    "num_scenes": 5,
    "pace": "quick"
  }'
```

### Step 2: Generate Audio
```bash
curl -X POST "http://localhost:8000/v1/audio/generate" \
  -H "Content-Type: application/json" \
  -d '{
    "text": "Success comes to those who work hard",
    "voice": "magnetic_man"
  }'
```

### Step 3: Generate Visuals
```bash
curl -X POST "http://localhost:8000/v1/visuals/generate" \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "Motivational workspace with success symbols",
    "style": "cinematic",
    "aspect_ratio": "9:16",
    "num_images": 5
  }'
```

### Step 4: Create Video
```bash
curl -X POST "http://localhost:8000/v1/videos/create" \
  -H "Content-Type: application/json" \
  -d '{
    "script_id": "script_123",
    "audio_id": "audio_456",
    "visual_ids": ["visual_1", "visual_2"],
    "output_format": "mp4",
    "quality": "1080p"
  }'
```

---

## 🌐 Access Points

| Component | URL |
|-----------|-----|
| **Frontend** | http://localhost:3000 |
| **API Docs (Swagger)** | http://localhost:8000/docs |
| **API Docs (ReDoc)** | http://localhost:8000/redoc |
| **API Base URL** | http://localhost:8000/v1 |
| **Health Check** | http://localhost:8000/health |

---

## 🔐 Security & Headers

```bash
# Optional: Use X-API-Key header
curl -H "X-API-Key: your-api-key" \
  "http://localhost:8000/v1/config/voices"
```

---

## 📦 Tech Stack

- **Backend:** FastAPI, Python 3.8+, Uvicorn
- **Frontend:** HTML5, CSS3, JavaScript
- **Server:** Python HTTP Server (Simple & Lightweight)
- **API:** RESTful with JSON payloads
- **Documentation:** Swagger UI & ReDoc

---

## ✨ Features

✅ **AI-Powered Script Generation** - Automated video script creation  
✅ **Multi-Voice Support** - 10 professional voice options  
✅ **Multiple Art Styles** - 6 different visual styles  
✅ **Flexible Aspect Ratios** - Portrait, landscape, and square formats  
✅ **Social Media Integration** - Post to multiple platforms  
✅ **Batch Processing** - Create multiple videos at once  
✅ **Progress Tracking** - Monitor video creation status  
✅ **Fast & Scalable** - Built with FastAPI for high performance  
✅ **Interactive Docs** - Built-in Swagger documentation  

---

## 📋 Required Dependencies

### Backend
- fastapi==0.104.1
- uvicorn==0.24.0
- pydantic==2.5.0
- python-multipart==0.0.6

### Frontend
- Python 3.7+ (for HTTP server)
- Modern web browser (Chrome, Firefox, Safari, Edge)

---

## 🐛 Troubleshooting

**Backend won't start:**
```bash
# Make sure you're in the backend directory
cd backend
# Install dependencies
pip install -r requirements.txt
# Run with proper import string
python main.py
```

**Frontend won't load:**
```bash
# Make sure you're in the frontend directory
cd frontend
# Start the server
python server.py
# Visit http://localhost:3000
```

**Port already in use:**
```bash
# Change port in server.py (frontend)
# Or kill the process using the port
```

**CORS errors:**
- Backend is configured to accept requests from frontend
- Both servers must be running simultaneously

---

## 📞 Support & Documentation

- **API Docs:** http://localhost:8000/docs (Swagger UI)
- **ReDoc:** http://localhost:8000/redoc
- **Backend README:** [backend/README.md](backend/README.md)

---

## 📄 License

This project is open-source and available for educational and commercial use.

---

## 🎯 Roadmap

- [ ] Advanced AI models for better script generation
- [ ] Real-time video preview
- [ ] More voice options and languages
- [ ] Advanced editing capabilities
- [ ] Video analytics dashboard
- [ ] Team collaboration features
- [ ] Cloud storage integration

---

**Made with ❤️ for content creators and marketers**