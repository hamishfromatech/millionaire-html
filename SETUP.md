# Quick Setup Guide

## 🎮 Playing Without AI (Instant)

**No installation needed!**
1. Double-click `index.html`
2. Click "🎯 START GAME"
3. Play with 16 default questions

---

## 🤖 Setting Up AI Custom Questions

### Prerequisites
- Node.js installed (v14 or higher)
- npm (comes with Node.js)

Check if you have them:
```bash
node --version
npm --version
```

If not installed, download from: https://nodejs.org/

### Setup Steps

**1. Open Terminal/Command Prompt**
```bash
cd /Users/hamishfromatech/Downloads/code/millionaire
```

**2. Install Dependencies**
```bash
npm install
```

This will install:
- express (web server)
- cors (handle cross-origin requests)
- node-fetch (make API calls)

**3. Start the Proxy Server**
```bash
npm start
```

You should see:
```
🚀 Proxy server running on http://localhost:3001
📡 Ready to proxy requests to Ollama API
```

**Keep this terminal window open!** The server needs to stay running.

**4. Open the Game**
- Open `index.html` in your browser
- Click "✨ Customize Questions"
- Enter what kind of questions you want
- Click "🤖 Generate Questions"

---

## 🔧 Troubleshooting

### "Cannot connect to proxy server"
- Make sure you ran `npm start` in the terminal
- Check that you see "Proxy server running on http://localhost:3001"
- Don't close the terminal window

### "npm: command not found"
- Install Node.js from https://nodejs.org/
- Restart your terminal after installation

### "Port 3001 already in use"
- Another app is using port 3001
- Edit `proxy-server.js` and change `const PORT = 3001` to another port (e.g., 3002)
- Update the fetch URL in `script.js` to match

### Questions take too long to generate
- AI generation can take 10-60 seconds depending on the API
- Be patient and watch for the loading spinner
- Check your internet connection

### API returns errors
- Check if you need an Ollama API key
- Verify the Ollama API endpoint is accessible
- Check console logs for detailed error messages

---

## 📚 API Information

**Ollama API Endpoint:**
- URL: `https://ollama.com/api/chat`
- Model: `gpt-oss:120b`
- Authentication: Optional (enter API key in modal)

**Local Proxy:**
- Runs on `http://localhost:3001`
- Handles CORS issues
- Forwards requests to Ollama API
- Returns formatted questions

---

## 🎯 Usage Tips

**Good Prompts:**
```
"Generate 16 questions about space exploration, from easy to expert level"

"Create questions about famous scientists and their discoveries, 
suitable for high school students"

"Make 16 challenging questions about programming languages 
and computer science concepts"
```

**Bad Prompts:**
```
"questions" (too vague)
"hard stuff" (not specific enough)
"1000 questions about everything" (wrong quantity)
```

---

## 🛑 Stopping the Server

When done:
1. Go to the terminal running the proxy
2. Press `Ctrl + C` (or `Cmd + C` on Mac)
3. Server will shut down

---

Need help? Check the full README.md for more details!
