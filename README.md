# ✨ SpecForge - AI-Powered Product Specification Generator

**SpecForge** is an intelligent tool that transforms product ideas into comprehensive technical specifications using Google's Gemini AI. Perfect for startups, product managers, and technical architects.

## 🎯 Features

- **AI-Powered Spec Generation**: Transform ideas into detailed product specifications in seconds
- **Professional PRD Output**: Generate Product Requirements Documents automatically
- **Architecture & Schema Design**: Get suggested system architecture and database schemas
- **Development Roadmap**: Structured 3-phase roadmap for implementation
- **Multi-Format Export**: Export as PDF or copy as Markdown
- **Tech Stack Recommendations**: AI-suggested technology recommendations
- **Real-Time Preview**: Tabbed interface for viewing different spec sections

## 📋 Generated Specification Includes

1. **PRD (Product Requirements Document)**
   - Executive summary
   - Key features
   - Use cases

2. **Development Roadmap**
   - Phase 1: Foundation
   - Phase 2: MVP
   - Phase 3: Launch

3. **System Architecture**
   - High-level design
   - Component relationships
   - Integration points

4. **Database Schema**
   - Table/collection definitions
   - Data types and relationships
   - Indexing strategies

5. **Technical Stack**
   - Frontend framework
   - Backend technology
   - Database solution
   - Cloud infrastructure

## 🚀 Quick Start

### Prerequisites

- Node.js (v16+)
- npm or yarn
- Google Gemini API Key (free tier available)

### Installation

```bash
# Clone or navigate to the project directory
cd specforge

# Install backend dependencies
cd backend
npm install

# Create .env file with your Gemini API Key
echo "GEMINI_API_KEY=your_api_key_here" > .env

# Start the server
npm start
```

The server will run on `http://localhost:5000`

### Using SpecForge

1. **Open the Application**
   - Navigate to `http://localhost:5000` in your browser

2. **Enter Your Idea**
   - Describe your product concept in the "Startup Vision" text area
   - Example: "An AI-powered meal planning app that reduces food waste"

3. **Generate Specification**
   - Click "Generate Documentation"
   - Wait for Gemini AI to process (usually 5-15 seconds)

4. **Review the Results**
   - Switch between tabs: PRD → Roadmap → Architecture → Schema
   - View technical stack recommendations on the right sidebar

5. **Export Your Spec**
   - **Export PDF**: Download as a professional PDF document
   - **Copy MD**: Copy markdown to clipboard for sharing or further editing

## 📁 Project Structure

```
specforge/
├── backend/
│   ├── package.json
│   ├── server.js          # Express server + Gemini API integration
│   └── .env               # Your API key (create this)
├── frontend/
│   ├── index.html         # Main UI structure
│   ├── style.css          # Styling and layout
│   ├── script.js          # Frontend logic + export functions
│   └── assets/
└── README.md              # This file
```

## 🔧 Technical Architecture

```
┌─────────────────────────────────────────────────────┐
│                   User Browser                       │
│  ┌─────────────────────────────────────────────────┐ │
│  │    SpecForge UI (React-like Interface)          │ │
│  │  - Input textarea for product idea              │ │
│  │  - Tabbed specification viewer                  │ │
│  │  - PDF & Markdown export buttons                │ │
│  └──────────────────┬──────────────────────────────┘ │
└─────────────────────┼────────────────────────────────┘
                      │ HTTP POST /generate
                      │ { idea: "..." }
┌─────────────────────┴────────────────────────────────┐
│            Express Backend Server                    │
│  ┌─────────────────────────────────────────────────┐ │
│  │  Route Handler: POST /generate                  │ │
│  │  - Receive product idea                         │ │
│  │  - Generate AI prompt                           │ │
│  └──────────────────┬──────────────────────────────┘ │
│                    │                                  │
│  ┌─────────────────▼──────────────────────────────┐ │
│  │  Google Generative AI (Gemini)                 │ │
│  │  - Model: gemini-2.5-flash                     │ │
│  │  - Returns structured JSON spec                │ │
│  └──────────────────┬──────────────────────────────┘ │
│                    │                                  │
│  ┌─────────────────▼──────────────────────────────┐ │
│  │  JSON Response Parser                          │ │
│  │  - Clean markdown code blocks                  │ │
│  │  - Validate schema                             │ │
│  │  - Return to client                            │ │
│  └──────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────┘
```

## 📊 Example Specification Output

When you submit an idea like *"An AI recipe generator for reducing food waste"*, you'll get:

### PRD
- Executive summary highlighting the problem and solution
- 5+ detailed features

### Roadmap
- Phase 1: Build foundational infrastructure
- Phase 2: Develop MVP features
- Phase 3: Launch and scale

### Architecture
- Microservices design
- API gateway pattern
- Frontend → Backend → Database flow

### Database Schema
- Users table with authentication
- Recipes collection
- Inventory tracking
- Usage analytics

### Tech Stack
- **Frontend**: React 18, Next.js
- **Backend**: Node.js/Express
- **Database**: PostgreSQL with Redis
- **Cloud**: AWS with Docker

## 🔑 Environment Setup

### Getting a Gemini API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Click "Create API Key"
3. Copy the key
4. Create `.env` file in `backend/` folder:
   ```
   GEMINI_API_KEY=your_key_here
   ```

### Environment Variables

```env
GEMINI_API_KEY=your_google_generative_ai_key
# Optional:
PORT=5000
NODE_ENV=development
```

## 📥 Export Formats

### PDF Export
- Professional formatted document
- All sections included (PRD, Roadmap, Architecture, Schema, Tech Stack)
- Print-ready layout
- Timestamp included
- Filename: `specforge-{timestamp}.pdf`

### Markdown Export
- GitHub-flavored markdown
- Formatted tables for tech stack
- Code blocks for architecture and schema
- Easy to share and version control
- Can be edited in any text editor

## 🛠️ Troubleshooting

### "Server Error. Make sure 'node server.js' is running."

**Solution:**
```bash
cd backend
npm install
node server.js
```

### "Missing GEMINI_API_KEY in .env"

**Solution:**
1. Create `backend/.env` file
2. Add: `GEMINI_API_KEY=your_key_here`
3. Restart server

### PDF Export Not Working

**Solution:**
- Clear browser cache and refresh
- Check browser console for errors (F12)
- Ensure html2pdf.js library is loaded
- Try a different browser

### Markdown Copy Not Working

**Solution:**
- Check browser console for errors
- Ensure browser allows clipboard access
- Try right-click → Copy as alternative

## 🎨 Customization

### Changing the AI Model

Edit `backend/server.js`:
```javascript
const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" }); // Change here
```

### Modifying the Spec Prompt

Edit the prompt in `backend/server.js` POST handler to change what fields are generated.

### Styling Changes

Edit `frontend/style.css` to customize colors, fonts, and layout.

## 📝 Use Cases

- **Startups**: Create investor-ready product specifications
- **Product Managers**: Generate baseline documentation for sprints
- **Technical Architects**: Get alternative architecture suggestions
- **Students**: Learn product design and technical documentation
- **Consultants**: Quickly prototype product ideas for clients

## 🚀 Deployment

### Vercel (Frontend + Backend)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Heroku

```bash
# Create Procfile in backend/
echo "web: node server.js" > backend/Procfile

# Deploy
git push heroku main
```

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY backend/package.json .
RUN npm install
COPY backend/ .
EXPOSE 5000
CMD ["node", "server.js"]
```

## 📊 Performance

- **Generation Time**: 5-15 seconds per spec
- **Response Size**: ~2-5 KB JSON
- **API Calls**: 1 per specification
- **Rate Limiting**: Depends on Gemini API tier

## 🔐 Security

- API keys stored in `.env` (never committed)
- CORS enabled for local development
- Input validation on all endpoints
- No data persistence (specs generated on-demand)

## 📄 License

MIT License - Feel free to use and modify

## 🤝 Contributing

Contributions welcome! Areas for improvement:
- Additional export formats (Word, HTML)
- Collaboration features
- Spec versioning
- Template library
- Multi-language support

## 💡 Tips for Best Results

1. **Be Specific**: More detailed ideas → Better specs
   - ❌ "A social media app"
   - ✅ "A social media app for book lovers to share reviews and recommendations"

2. **Include Problems**: Explain what problem you're solving
   - "App to help busy parents meal plan efficiently while reducing food waste"

3. **Define Users**: Mention target audience
   - "For health-conscious millennials who cook at home"

4. **Export Strategy**:
   - Use PDF for presentations
   - Use Markdown for documentation systems

## 📞 Support

For issues or questions:
1. Check the troubleshooting section
2. Verify your Gemini API key is valid
3. Check browser console for errors (F12)
4. Ensure Node.js and npm are updated

---

**Happy speccing! 🎉 Build amazing products with SpecForge.**

*Powered by Google Generative AI (Gemini)*
