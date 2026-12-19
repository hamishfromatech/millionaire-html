# Who Wants to Be a Millionaire - AI Edition

A premium web-based trivia game with **AI-powered custom question generation**!

## 🎮 Features

### Game Features
- **16 Questions** leading to a $2,000,000 prize
- **3 Lifelines**: 50:50, Phone a Friend, Ask the Audience
- **Milestone System**: Guaranteed winnings at $1,000, $32,000, and $1,000,000
- **Premium UI**: Beautiful animations, transitions, and game show aesthetic
- **Audio Effects**: Intro music, question music, correct/wrong sounds
- **Phone Animation**: Full-screen calling animation with ringing sound

### 🤖 AI Custom Questions Feature

Generate personalized questions using AI (Ollama API)!

#### How to Use:

1. **Click "✨ Customize Questions"** on the intro screen
2. **Describe your questions** in natural language, for example:
   - "Generate 16 questions about computer science, from easy to expert level"
   - "Create questions about 90s pop culture, movies, and music"
   - "Make challenging questions about world geography and capitals"
   - "Generate questions suitable for kids aged 10-12 about science"

3. **(Optional) Enter your Ollama API Key** if you have one
4. **Click "🤖 Generate Questions"** and wait 10-30 seconds
5. **Start the game** with your custom questions!

#### API Format

The AI generates questions in this format:
```json
{
  "questions": [
    {
      "question": "What is the capital of France?",
      "answers": ["London", "Berlin", "Paris", "Madrid"],
      "correctAnswer": 2
    }
  ]
}
```

#### API Configuration

The game uses a local proxy server to communicate with Ollama API:
- **Proxy Endpoint**: `http://localhost:3001/api/generate-questions`
- **Ollama API**: `https://ollama.com/api/chat`
- **Model**: `gpt-oss:120b`

**Why a Proxy Server?**
Browsers block direct API calls to Ollama due to CORS (Cross-Origin Resource Sharing) restrictions. The proxy server:
- Runs locally on your machine
- Makes API calls server-side (no CORS issues)
- Forwards responses back to the browser

**Using Your Own API Key:**
1. Get an API key from Ollama (if required)
2. Enter it in the "API Key" field when customizing questions
3. The proxy will include it in requests to Ollama

## 🎯 Game Rules

1. Answer 16 multiple-choice questions correctly
2. Each wrong answer ends the game (you keep guaranteed money)
3. Use lifelines strategically:
   - **50:50**: Removes two wrong answers
   - **Phone a Friend**: Shows what your friend thinks
   - **Ask the Audience**: Displays audience poll results
4. Milestones guarantee your winnings:
   - Question 5: $1,000 guaranteed
   - Question 10: $32,000 guaranteed
   - Question 15: $1,000,000 guaranteed

## 🛠️ Technical Stack

- **HTML5** - Structure
- **CSS3** - Animations & styling
- **JavaScript (Vanilla)** - Game logic
- **Basecoat UI** - Component library
- **Tailwind CSS** - Utility classes
- **Ollama API** - AI question generation

## 🚀 Getting Started

### Quick Start (Default Questions)
1. Open `index.html` in a modern web browser
2. Click "START GAME" to play with default questions
3. No setup required!

### AI Custom Questions Setup

To use AI-generated custom questions, you need to run the proxy server:

**Step 1: Install Dependencies**
```bash
cd millionaire
npm install
```

**Step 2: Start the Proxy Server**
```bash
npm start
```

You should see:
```
🚀 Proxy server running on http://localhost:3001
📡 Ready to proxy requests to Ollama API
```

**Step 3: Open the Game**
1. Open `index.html` in your browser
2. Click "✨ Customize Questions"
3. Enter your question preferences
4. Click "🤖 Generate Questions"
5. Wait 10-30 seconds for AI to generate questions
6. Start playing with your custom questions!

## 📝 Question Format

When adding manual questions to `script.js`:

```javascript
{
  question: "Your question here?",
  answers: ["Option A", "Option B", "Option C", "Option D"],
  correctAnswer: 0  // Index of correct answer (0-3)
}
```

## 🎨 Customization

- Edit colors in the CSS `<style>` section
- Add more questions to the `questions` array in `script.js`
- Modify money levels in `moneyLevels` array
- Change audio files by updating `<audio>` src attributes

## 🐛 Troubleshooting

**AI Generation Not Working?**
- Check your internet connection
- Verify API key if using one
- Make sure your prompt is clear and specific
- Try a shorter, simpler description

**Audio Not Playing?**
- Some browsers require user interaction before audio
- Check browser audio permissions
- External audio URLs may be blocked by CORS

## 📄 License

Dual-licensed by The A-Tech Corporation PTY LTD:

- **MIT + No Claude License (MITNC-1.0)** — free for individuals, solo founders, and businesses with less than USD $10M in total annual revenue. MIT-style permissive terms for everyone except **Anthropic, PBC** and its affiliates, who receive no license or rights of any kind — including no training, evaluation, or distillation. See [MITNC-1.0](https://github.com/the-shop/mitnc).
- **The A-Tech Corporation License** required for organizations with USD $10M or more in annual revenue deploying Who Wants to Be a Millionaire — AI Edition across departments and users. Contact [The A-Tech Corporation](https://theatechcorporation.com).

See [LICENSE](LICENSE) for full terms.

---

Enjoy the game and have fun with AI-generated questions! 🎉
