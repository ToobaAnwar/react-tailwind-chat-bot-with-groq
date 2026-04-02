# 💬 AI Chat App with Streaming

A modern, real-time AI chat application built with React, TypeScript, and Tailwind CSS. Built with streaming responses for a smooth, interactive experience.

## 🎯 Features

- ✅ **Real-time Streaming** - Responses appear letter-by-letter (not all at once)
- ✅ **Chat History** - All conversations kept in memory during session
- ✅ **Beautiful UI** - Clean, modern interface with Tailwind CSS
- ✅ **Dual API Support** - Works with Groq 
- ✅ **Error Handling** - Graceful error messages and recovery
- ✅ **Loading States** - Visual feedback during API calls
- ✅ **Responsive Design** - Works on desktop, tablet, mobile

## 🚀 Quick Start

### Prerequisites
- Node.js v16+ 
- npm or yarn
- An API key from Groq or Anthropic

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd ai-chat-app
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env.local` file (copy from `.env.local.example`):
```bash
# For groq
VITE_API_TYPE=groq
VITE_GROQ_API_KEY=your_api_key_here

# For Claude (alternative)
# VITE_API_TYPE=anthropic
# VITE_ANTHROPIC_API_KEY=your_api_key_here
```

4. Start the development server:
```bash
npm run dev
```

5. Open http://localhost:5173 in your browser

## 📚 Documentation

For **complete step-by-step setup guide**: See [SETUP.md](./SETUP.md)

This includes:
- Detailed explanation of streaming
- How to get API keys
- Architecture overview
- Customization options
- Troubleshooting tips
- Deployment guides

## 🛠️ Tech Stack

- **Frontend**: React 19 + TypeScript
- **Styling**: Tailwind CSS
- **Build**: Vite
- **APIs**: Groq / Anthropic Claude
- **Streaming**: Web API ReadableStream

## 📁 Project Structure

```
src/
├── components/
│   ├── ChatContainer.tsx    # Main chat component (logic & state)
│   └── Message.tsx          # Individual message display
├── api/
│   └── streaming.ts         # API handlers for streaming responses
├── types/
│   └── index.ts             # TypeScript interfaces
├── App.tsx                  # App entry point
└── App.css                  # Styles
```

## 🔑 How Streaming Works

Instead of waiting for the complete AI response:

### Traditional (No Streaming)
```
User: "Hello"
[Wait 5 seconds...]
AI: "Hello! How can I help?" [appears all at once]
```

### With Streaming ✨
```
User: "Hello"
AI: "Hello!" [instant]
    "Hello! How" [100ms later]
    "Hello! How can" [200ms later]
    [continues streaming...]
```

## 🎨 Customization

### Change the AI Model
Edit `src/api/streaming.ts`:
```typescript
// For GPT-4 (more powerful, more expensive)
model: "gpt-4",

// For Claude Opus (more powerful)
model: "claude-3-opus-20240229",
```

### Adjust Creativity
```typescript
temperature: 0.7,  // 0-2 (higher = more creative)
```

### Set Response Length
```typescript
max_tokens: 1000,  // Max tokens in response (~250-300 words)
```

## 🌐 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
# Set environment variable: VITE_GROQ_API_KEY
```

### Netlify
Connect your GitHub repo and add environment variables in settings.

### Docker
```bash
docker build -t ai-chat-app .
docker run -p 5173:5173 ai-chat-app
```

## ⚠️ Security Notes

- ✅ API keys are stored in `.env.local` (never committed to git)
- ✅ Environment variables loaded at build time
- ✅ `.gitignore` prevents accidental exposure
- ⚠️ Never hardcode API keys in source code
- ⚠️ Regenerate keys if accidentally exposed

## 📝 Available Scripts

```bash
# Start development server (with HMR)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linting
npm run lint
```

## 🤝 Contributing

Feel free to fork, modify, and improve this project!

## 📄 License

MIT

## 🎓 Learning Resources

- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Groq API Docs](https://console.groq.com/docs/overview)
- [Anthropic Claude Docs](https://docs.anthropic.com/)

## 💡 Ideas for Extensions

- [ ] Save conversations to database
- [ ] User authentication
- [ ] Image support (DALL-E integration)
- [ ] Code syntax highlighting
- [ ] Voice input/output
- [ ] Conversation sharing
- [ ] Dark mode
- [ ] Multiple chat threads

## 🐛 Troubleshooting

**App won't start?**
- Check Node.js version: `node --version` (need v16+)
- Delete `node_modules` and run `npm install` again

**API error?**
- Verify API key in `.env.local`
- Check API provider status page
- Ensure you have billing enabled and credit available

**Streaming not working?**
- Check browser console (F12)
- Ensure network connection is stable
- Try a different API provider

## 📞 Need Help?

See [SETUP.md](./SETUP.md) for detailed troubleshooting and setup instructions.

---

**Made with ❤️ for learning and building AI applications**

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
