import axios from 'axios';

const API_KEY_OPENWEATHER = import.meta.env.VITE_OPENWEATHER_API_KEY || '';
const API_KEY_NEWS = import.meta.env.VITE_NEWS_API_KEY || '';
const API_KEY_ALPHAVANTAGE = import.meta.env.VITE_ALPHAVANTAGE_API_KEY || '';
const API_KEY_OPENAI = import.meta.env.VITE_OPENAI_API_KEY || '';
const API_KEY_GEMINI = import.meta.env.VITE_GEMINI_API_KEY || '';

// Weather API
export const getWeather = async (city: string = 'London') => {
  try {
    if (!API_KEY_OPENWEATHER) {
      // Fallback mock data
      return {
        name: city,
        main: { temp: 20, feels_like: 19, humidity: 65 },
        weather: [{ main: 'Clear', description: 'clear sky', icon: '01d' }],
        wind: { speed: 3.5 },
      };
    }
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY_OPENWEATHER}&units=metric`
    );
    return response.data;
  } catch (error) {
    console.error('Weather API error:', error);
    return {
      name: city,
      main: { temp: 20, feels_like: 19, humidity: 65 },
      weather: [{ main: 'Clear', description: 'clear sky', icon: '01d' }],
      wind: { speed: 3.5 },
    };
  }
};

// Stock Prices API
export const getStockPrice = async (symbol: string = 'AAPL') => {
  try {
    if (!API_KEY_ALPHAVANTAGE) {
      // Fallback mock data
      return {
        symbol,
        price: (Math.random() * 200 + 100).toFixed(2),
        change: (Math.random() * 10 - 5).toFixed(2),
        changePercent: (Math.random() * 5 - 2.5).toFixed(2),
      };
    }
    const response = await axios.get(
      `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${API_KEY_ALPHAVANTAGE}`
    );
    const data = response.data['Global Quote'];
    if (data) {
      return {
        symbol,
        price: parseFloat(data['05. price']).toFixed(2),
        change: parseFloat(data['09. change']).toFixed(2),
        changePercent: parseFloat(data['10. change percent'].replace('%', '')).toFixed(2),
      };
    }
    throw new Error('Invalid response');
  } catch (error) {
    console.error('Stock API error:', error);
    return {
      symbol,
      price: (Math.random() * 200 + 100).toFixed(2),
      change: (Math.random() * 10 - 5).toFixed(2),
      changePercent: (Math.random() * 5 - 2.5).toFixed(2),
    };
  }
};

// News API
export const getNews = async (category: string = 'general', limit: number = 5) => {
  try {
    if (!API_KEY_NEWS) {
      // Fallback mock data
      return Array.from({ length: limit }, (_, i) => ({
        title: `News Article ${i + 1}`,
        description: `This is a sample news article description ${i + 1}`,
        url: '#',
        publishedAt: new Date().toISOString(),
        source: { name: 'Sample News' },
      }));
    }
    const response = await axios.get(
      `https://newsapi.org/v2/top-headlines?category=${category}&pageSize=${limit}&apiKey=${API_KEY_NEWS}`
    );
    return response.data.articles || [];
  } catch (error) {
    console.error('News API error:', error);
    return Array.from({ length: limit }, (_, i) => ({
      title: `News Article ${i + 1}`,
      description: `This is a sample news article description ${i + 1}`,
      url: '#',
      publishedAt: new Date().toISOString(),
      source: { name: 'Sample News' },
    }));
  }
};

// AI Assistant - OpenAI
export const chatWithOpenAI = async (message: string): Promise<string> => {
  try {
    if (!API_KEY_OPENAI) {
      return 'OpenAI API key not configured. Please add VITE_OPENAI_API_KEY to your .env file.';
    }
    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: message }],
        max_tokens: 150,
      },
      {
        headers: {
          'Authorization': `Bearer ${API_KEY_OPENAI}`,
          'Content-Type': 'application/json',
        },
      }
    );
    return response.data.choices[0].message.content;
  } catch (error) {
    console.error('OpenAI API error:', error);
    return 'Sorry, I encountered an error. Please check your API key configuration.';
  }
};

// AI Assistant - Gemini
export const chatWithGemini = async (message: string): Promise<string> => {
  try {
    if (!API_KEY_GEMINI) {
      return 'Gemini API key not configured. Please add VITE_GEMINI_API_KEY to your .env file.';
    }
    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${API_KEY_GEMINI}`,
      {
        contents: [{ parts: [{ text: message }] }],
      }
    );
    return response.data.candidates[0].content.parts[0].text;
  } catch (error) {
    console.error('Gemini API error:', error);
    return 'Sorry, I encountered an error. Please check your API key configuration.';
  }
};

