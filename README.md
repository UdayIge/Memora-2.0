# Memora - ( Claude-like Chat App )

A modern, responsive chat application built with React, Tailwind CSS, and JavaScript that integrates with both OpenAI and Google Gemini AI models.

## Features

- 🤖 **Dual AI Models**: Switch between OpenAI GPT and Google Gemini flash 2.5
- 💬 **Real-time Chat**: Interactive conversations with AI assistants
- 📱 **Responsive Design**: Works seamlessly on all screen sizes
- 🌙 **Dark/Light Mode**: Toggle between themes with system preference detection
- 📚 **Chat History**: Persistent chat sessions with easy navigation
- 🎨 **Modern UI**: Beautiful, intuitive interface with smooth animations
- 📝 **Markdown Support**: Rich text formatting and code syntax highlighting
- ⌨️ **Keyboard Shortcuts**: Enter to send, Shift+Enter for new lines
- 🔍 **Search & Navigation**: Easy access to previous conversations

## Tech Stack

- **Frontend**: React 18, JavaScript
- **Styling**: Tailwind CSS
- **AI Integration**: OpenAI SDK, Google Generative AI SDK
- **Markdown**: React Markdown with syntax highlighting
- **Icons**: Lucide React
- **Build Tool**: Vite

## Prerequisites

- Node.js 16+ 
- npm or yarn
- OpenAI API key
- Google Gemini API key

## Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd "chat app"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   - Copy `env.example` to `.env.local`
   - Add your API keys:
   ```bash
   VITE_OPENAI_API_KEY=your_openai_api_key_here
   VITE_GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

## Getting API Keys

### OpenAI
1. Visit [OpenAI Platform](https://platform.openai.com/)
2. Sign up or log in
3. Navigate to API Keys section
4. Create a new API key
5. Copy and paste into your `.env.local` file

### Google Gemini
1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Create a new API key
4. Copy and paste into your `.env.local` file

## Usage

### Starting a New Chat
- Click the "New Chat" button in the sidebar
- Or simply start typing in the input field

### Switching AI Models
- Click the user icon in the sidebar header
- Choose between OpenAI and Gemini models
- Your selection is saved for future chats

### Chat Features
- **Send Messages**: Type and press Enter or click Send
- **New Lines**: Use Shift+Enter for line breaks
- **Markdown**: Use markdown syntax for formatting
- **Code Blocks**: Get syntax-highlighted code responses
- **Chat History**: Access previous conversations from the sidebar

### Theme Toggle
- Click the sun/moon icon in the sidebar header
- Theme preference is automatically saved

## Project Structure

```
src/
├── components/            # React components
│   ├── Sidebar.jsx     # Chat history and navigation
│   ├── ChatArea.jsx    # Main chat interface
│   ├── Message.jsx     # Individual message display
│   └── ChatInput.jsx   # Message input and controls
├── context/            # React context providers
│   ├── ThemeContext.js # Dark/light mode management
│   └── ChatContext.js  # Chat state and AI integration
├── App.jsx             # Main application component
├── main.jsx            # Application entry point
└── index.css           # Global styles and Tailwind
```

## Customization

### Colors
Modify the color scheme in `tailwind.config.js`:
```javascript
colors: {
  primary: {
    50: '#eff6ff',
    100: '#dbeafe',
    // ... customize your primary colors
  }
}
```

### Animations
Customize animations in `tailwind.config.js`:
```javascript
animation: {
  'fade-in': 'fadeIn 0.5s ease-in-out',
  'slide-up': 'slideUp 0.3s ease-out',
  // ... add your custom animations
}
```

## Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## Troubleshooting

### API Key Issues
- Ensure your `.env.local` file is in the project root
- Verify API keys are correct and have sufficient credits
- Check browser console for error messages

### Build Issues
- Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Ensure Node.js version is 16 or higher

### Styling Issues
- Verify Tailwind CSS is properly configured
- Check that all CSS classes are included in the build

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

For issues and questions:
- Check the troubleshooting section above
- Review the code comments for implementation details
- Open an issue on the repository

---

**Note**: This application requires valid API keys to function. Make sure to keep your API keys secure and never commit them to version control.
