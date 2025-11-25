# AI-Powered Personal Dashboard

A modern, customizable React dashboard application with multiple widgets including weather, stock prices, to-do lists, notes, AI assistant, and news feed. Features dark/light mode and persistent data storage.

## Features

- 🌤️ **Weather Widget** - Real-time weather information for any city
- 📈 **Stock Prices Widget** - Track stock prices with customizable symbols
- ✅ **To-Do List** - Manage your tasks with a clean interface
- 📝 **Notes** - Create and manage notes with rich text support
- 🤖 **AI Assistant** - Chat with OpenAI or Google Gemini AI
- 📰 **News Feed** - Browse news by category (General, Business, Technology, Sports, Entertainment)
- 🌓 **Dark/Light Mode** - Toggle between themes with persistent preference
- 🔐 **Authentication** - Simple login system (demo mode)

## Tech Stack

- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **React Router** for navigation
- **Axios** for API calls
- **Lucide React** for icons
- **LocalStorage** for data persistence

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Clone or download this repository

2. Install dependencies:
```bash
npm install
```

3. (Optional) Set up API keys by creating a `.env` file:
```bash
cp .env.example .env
```

Then edit `.env` and add your API keys:
- `VITE_OPENWEATHER_API_KEY` - Get from [OpenWeather](https://openweathermap.org/api)
- `VITE_NEWS_API_KEY` - Get from [NewsAPI](https://newsapi.org/)
- `VITE_ALPHAVANTAGE_API_KEY` - Get from [Alpha Vantage](https://www.alphavantage.co/support/#api-key)
- `VITE_OPENAI_API_KEY` - Get from [OpenAI](https://platform.openai.com/api-keys)
- `VITE_GEMINI_API_KEY` - Get from [Google AI Studio](https://makersuite.google.com/app/apikey)

**Note:** The app works with mock data if API keys are not provided, so you can test it immediately!

### Running the App

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Usage

1. **Login**: Enter any email and password to access the dashboard (demo mode)

2. **Weather**: Search for any city to see current weather conditions

3. **Stocks**: Add stock symbols (e.g., AAPL, GOOGL) to track prices

4. **To-Do List**: Add, complete, and delete tasks

5. **Notes**: Create multiple notes, edit them, and save changes

6. **AI Assistant**: Switch between OpenAI and Gemini, then chat with the AI

7. **News**: Browse news by category and click articles to read more

8. **Theme**: Toggle dark/light mode using the moon/sun icon in the header

## Data Persistence

- User authentication state
- Theme preference
- To-do list items
- Notes
- All data is stored in browser localStorage

## Project Structure

```
src/
├── components/          # React components
│   ├── Login.tsx
│   ├── Dashboard.tsx
│   ├── WeatherWidget.tsx
│   ├── StockWidget.tsx
│   ├── TodoWidget.tsx
│   ├── NotesWidget.tsx
│   ├── AIAssistantWidget.tsx
│   └── NewsWidget.tsx
├── contexts/           # React contexts
│   ├── AuthContext.tsx
│   └── ThemeContext.tsx
├── services/           # API services
│   └── api.ts
├── App.tsx            # Main app component
├── main.tsx           # Entry point
└── index.css          # Global styles
```

## License

MIT

## Contributing

Feel free to submit issues and enhancement requests!

